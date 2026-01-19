import { useState, useEffect, useCallback, useRef } from 'react';
import { supabase } from '../lib/supabaseClient';
import { Resource, ResourceFormData, ResourceStats, ResourceFilters, getCategoryFromMimeType } from '../types/resource';
import { useAuth } from '../contexts/AuthContext';

export function useResources(filters?: Partial<ResourceFilters>) {
  const { user } = useAuth();
  const [resources, setResources] = useState<Resource[]>([]);
  const [stats, setStats] = useState<ResourceStats>({
    total_resources: 0,
    total_documents: 0,
    total_videos: 0,
    total_audio: 0,
    total_downloads: 0,
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Use ref to track previous filters to avoid unnecessary re-fetches
const prevFiltersRef = useRef<string>('');

  // ============================================
  // FETCH RESOURCES
  // ============================================
  const fetchResources = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);

      let query = supabase
        .from('resources')
        .select(`
          *,
          uploader:user_profiles!uploaded_by(name),
          course:courses(title)
        `)
        .eq('status', 'active');

      // Apply filters
      if (filters?.category && filters.category !== 'all') {
        query = query.eq('category', filters.category);
      }

      if (filters?.courseId) {
        query = query.eq('course_id', filters.courseId);
      }

      if (filters?.search) {
        query = query.or(`title.ilike.%${filters.search}%,description.ilike.%${filters.search}%`);
      }

      // Apply sorting
      const sortBy = filters?.sortBy || 'created_at';
      const sortOrder = filters?.sortOrder || 'desc';
      query = query.order(sortBy, { ascending: sortOrder === 'asc' });

      const { data, error: fetchError } = await query;

      if (fetchError) throw fetchError;

      // Transform data
      const transformedData: Resource[] = (data || []).map((item: any) => ({
        ...item,
        uploader_name: item.uploader?.name || 'Unknown',
        course_title: item.course?.title || null,
      }));

      setResources(transformedData);
    } catch (err) {
      console.error('Error fetching resources:', err);
      setError(err instanceof Error ? err.message : 'Failed to fetch resources');
    } finally {
      setLoading(false);
    }
  }, [filters?.category, filters?.courseId, filters?.search, filters?.sortBy, filters?.sortOrder]);

  // ============================================
  // FETCH STATS
  // ============================================
  const fetchStats = useCallback(async () => {
    try {
      const { data, error: statsError } = await supabase.rpc('get_resource_stats');

      if (statsError) throw statsError;

      if (data && data.length > 0) {
        setStats({
          total_resources: Number(data[0].total_resources),
          total_documents: Number(data[0].total_documents),
          total_videos: Number(data[0].total_videos),
          total_audio: Number(data[0].total_audio),
          total_downloads: Number(data[0].total_downloads),
        });
      }
    } catch (err) {
      console.error('Error fetching stats:', err);
    }
  }, []);

  // ============================================
  // UPLOAD RESOURCE
  // ============================================
  const uploadResource = async (formData: ResourceFormData): Promise<void> => {
    if (!user) throw new Error('User not authenticated');
    if (!formData.file) throw new Error('No file provided');

    try {
      // 1. Upload file to storage
      const fileExt = formData.file.name.split('.').pop();
      const fileName = `${user.id}/${Date.now()}.${fileExt}`;
      
      const { error: uploadError } = await supabase.storage
        .from('resources')
        .upload(fileName, formData.file, {
          cacheControl: '3600',
          upsert: false,
        });

      if (uploadError) throw uploadError;

      // 2. Get public URL
      const { data: urlData } = supabase.storage
        .from('resources')
        .getPublicUrl(fileName);

      // 3. Determine category if not provided
      const category = formData.category || getCategoryFromMimeType(formData.file.type);

      // 4. Create database record
      const { error: insertError } = await supabase
        .from('resources')
        .insert({
          title: formData.title,
          description: formData.description || null,
          file_name: formData.file.name,
          file_url: urlData.publicUrl,
          file_size: formData.file.size,
          file_type: fileExt || 'unknown',
          category: category,
          course_id: formData.course_id,
          uploaded_by: user.id,
        });

      if (insertError) {
        // Rollback: delete uploaded file
        await supabase.storage.from('resources').remove([fileName]);
        throw insertError;
      }

      // Refresh data
      await Promise.all([fetchResources(), fetchStats()]);
    } catch (err) {
      console.error('Error uploading resource:', err);
      throw err;
    }
  };

  // ============================================
  // UPDATE RESOURCE
  // ============================================
  const updateResource = async (id: string, updates: Partial<ResourceFormData>): Promise<void> => {
    try {
      const updateData: any = {};

      if (updates.title !== undefined) updateData.title = updates.title;
      if (updates.description !== undefined) updateData.description = updates.description;
      if (updates.category !== undefined) updateData.category = updates.category;
      if (updates.course_id !== undefined) updateData.course_id = updates.course_id;

      const { error: updateError } = await supabase
        .from('resources')
        .update(updateData)
        .eq('id', id);

      if (updateError) throw updateError;

      await fetchResources();
    } catch (err) {
      console.error('Error updating resource:', err);
      throw err;
    }
  };

  // ============================================
  // DELETE RESOURCE
  // ============================================
  const deleteResource = async (id: string): Promise<void> => {
    try {
      // 1. Get resource to find file path
      const { data: resource, error: fetchError } = await supabase
        .from('resources')
        .select('file_url, uploaded_by')
        .eq('id', id)
        .single();

      if (fetchError) throw fetchError;

      // 2. Extract file path from URL
      const urlParts = resource.file_url.split('/');
      const filePath = `${resource.uploaded_by}/${urlParts[urlParts.length - 1]}`;

      // 3. Delete from database
      const { error: deleteError } = await supabase
        .from('resources')
        .delete()
        .eq('id', id);

      if (deleteError) throw deleteError;

      // 4. Delete from storage
      await supabase.storage
        .from('resources')
        .remove([filePath]);

      // Refresh data
      await Promise.all([fetchResources(), fetchStats()]);
    } catch (err) {
      console.error('Error deleting resource:', err);
      throw err;
    }
  };

  // ============================================
  // INCREMENT DOWNLOADS
  // ============================================
  const incrementDownloads = async (id: string): Promise<void> => {
    try {
      await supabase.rpc('increment_resource_downloads', { resource_id: id });
      
      // Update local state
      setResources(prev => 
        prev.map(r => r.id === id ? { ...r, downloads: r.downloads + 1 } : r)
      );
    } catch (err) {
      console.error('Error incrementing downloads:', err);
    }
  };

  // ============================================
  // DOWNLOAD RESOURCE
  // ============================================
  const downloadResource = async (resource: Resource): Promise<void> => {
    try {
      // Increment download count
      await incrementDownloads(resource.id);

      // Trigger download
      const link = document.createElement('a');
      link.href = resource.file_url;
      link.download = resource.file_name;
      link.target = '_blank';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    } catch (err) {
      console.error('Error downloading resource:', err);
      throw err;
    }
  };

  // ============================================
  // EFFECTS
  // ============================================
  useEffect(() => {
    // Create a stable key from filters to detect actual changes
    const filtersKey = JSON.stringify(filters);
    
    // Only fetch if filters actually changed
    if (prevFiltersRef.current !== filtersKey) {
      prevFiltersRef.current = filtersKey;
      fetchResources();
    }
  }, [fetchResources, filters]);

  useEffect(() => {
    fetchStats();
  }, [fetchStats]);

  return {
    resources,
    stats,
    loading,
    error,
    uploadResource,
    updateResource,
    deleteResource,
    downloadResource,
    refreshResources: fetchResources,
    refreshStats: fetchStats,
  };
}
