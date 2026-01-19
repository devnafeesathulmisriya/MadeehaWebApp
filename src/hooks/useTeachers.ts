// hooks/useTeachers.ts

import { useState, useEffect } from 'react';
import { supabase } from '../lib/supabaseClient';
import { Teacher, TeacherFormData } from '../types/teacher';

export function useTeachers() {
  const [teachers, setTeachers] = useState<Teacher[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchTeachers = async () => {
    try {
      setLoading(true);
      setError(null);
      
      const { data, error: fetchError } = await supabase
        .from('teachers')
        .select('*')
        .order('created_at', { ascending: false });

      if (fetchError) throw fetchError;
      
      setTeachers(data || []);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to fetch teachers');
      console.error('Error fetching teachers:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTeachers();

    // Subscribe to realtime changes
    const channel = supabase
      .channel('teachers_changes')
      .on(
        'postgres_changes',
        { event: '*', schema: 'public', table: 'teachers' },
        () => {
          fetchTeachers();
        }
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, []);

  const createTeacher = async (teacherData: TeacherFormData) => {
    try {
      const { data, error: createError } = await supabase
        .from('teachers')
        .insert([
          {
            ...teacherData,
            courses: 0,
            students: 0,
            rating: 0,
          }
        ])
        .select()
        .single();

      if (createError) throw createError;
      
      await fetchTeachers();
      return { data, error: null };
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to create teacher';
      return { data: null, error: errorMessage };
    }
  };

  const updateTeacher = async (id: string, teacherData: Partial<TeacherFormData>) => {
    try {
      const { data, error: updateError } = await supabase
        .from('teachers')
        .update({
          ...teacherData,
          updated_at: new Date().toISOString(),
        })
        .eq('id', id)
        .select()
        .single();

      if (updateError) throw updateError;
      
      await fetchTeachers();
      return { data, error: null };
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to update teacher';
      return { data: null, error: errorMessage };
    }
  };

  const deleteTeacher = async (id: string) => {
    try {
      const { error: deleteError } = await supabase
        .from('teachers')
        .delete()
        .eq('id', id);

      if (deleteError) throw deleteError;
      
      await fetchTeachers();
      return { error: null };
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to delete teacher';
      return { error: errorMessage };
    }
  };

  return {
    teachers,
    loading,
    error,
    createTeacher,
    updateTeacher,
    deleteTeacher,
    refreshTeachers: fetchTeachers,
  };
}