// import { useState, useEffect, useCallback } from 'react';
// import { supabase } from '../lib/supabaseClient';
// import { useAuth } from '../contexts/AuthContext';
// import {
//   Batch,
//   BatchWithDetails,
//   BatchListItem,
//   DashboardStats,
//   BatchFormData,
//   BatchFilters,
//   BatchStats,
// } from '../types/batchList.types';

// // ============================================
// // HELPER FUNCTIONS
// // ============================================

// function formatScheduleDisplay(days: string[], startTime: string, endTime: string): string {
//   const dayAbbr = days.map(d => d.substring(0, 3)).join(', ');
//   const start = formatTime(startTime);
//   const end = formatTime(endTime);
//   return `${dayAbbr} • ${start} - ${end}`;
// }

// function formatTime(time: string): string {
//   const [hours, minutes] = time.split(':');
//   const hour = parseInt(hours);
//   const ampm = hour >= 12 ? 'PM' : 'AM';
//   const displayHour = hour % 12 || 12;
//   return `${displayHour}:${minutes} ${ampm}`;
// }

// function formatNextClass(stats: BatchStats | null, batch: Batch): string {
//   if (!stats?.next_class_date || !stats.next_class_time) {
//     return 'No upcoming class';
//   }

//   const classDate = new Date(stats.next_class_date);
//   const today = new Date();
//   const tomorrow = new Date(today);
//   tomorrow.setDate(tomorrow.getDate() + 1);

//   // Reset time parts for comparison
//   today.setHours(0, 0, 0, 0);
//   tomorrow.setHours(0, 0, 0, 0);
//   classDate.setHours(0, 0, 0, 0);

//   const time = formatTime(stats.next_class_time);

//   if (classDate.getTime() === today.getTime()) {
//     return `Today at ${time}`;
//   } else if (classDate.getTime() === tomorrow.getTime()) {
//     return `Tomorrow at ${time}`;
//   } else {
//     const dayName = classDate.toLocaleDateString('en-US', { weekday: 'long' });
//     return `${dayName} at ${time}`;
//   }
// }

// function formatDuration(duration: string | null): string {
//   if (!duration) return '0:00';

//   // PostgreSQL interval format: "HH:MM:SS" or "X hours Y mins Z secs"
//   const match = duration.match(/(\d+):(\d+):(\d+)/);
//   if (match) {
//     const [, hours, minutes] = match;
//     if (parseInt(hours) > 0) {
//       return `${parseInt(hours)}:${minutes}:${match[3]}`;
//     }
//     return `${parseInt(minutes)}:${match[3]}`;
//   }

//   return duration;
// }

// function transformBatchToListItem(batch: BatchWithDetails): BatchListItem {
//   return {
//     id: batch.id,
//     name: batch.name,
//     course: batch.course?.title || 'Unknown Course',
//     schedule: formatScheduleDisplay(batch.schedule_days, batch.start_time, batch.end_time),
//     startDate: new Date(batch.start_date).toLocaleDateString('en-US', {
//       month: 'short',
//       day: 'numeric',
//       year: 'numeric',
//     }),
//     endDate: new Date(batch.end_date).toLocaleDateString('en-US', {
//       month: 'short',
//       day: 'numeric',
//       year: 'numeric',
//     }),
//     students: batch.stats?.active_students || 0,
//     capacity: batch.capacity,
//     teacher: batch.teacher?.name || 'Unknown Teacher',
//     status: batch.status,
//     attendance: batch.stats?.average_attendance || 0,
//     nextClass: formatNextClass(batch.stats || null, batch),
//     progress: batch.stats?.progress_percentage || 0,
//     latestLesson: batch.stats?.latest_lesson_title
//       ? {
//           title: batch.stats.latest_lesson_title,
//           date: new Date(batch.stats.latest_lesson_date || '').toLocaleDateString('en-US', {
//             day: 'numeric',
//             month: 'short',
//             year: 'numeric',
//           }),
//           duration: formatDuration(batch.stats.latest_lesson_duration),
//         }
//       : null,
//   };
// }

// // ============================================
// // CUSTOM HOOK
// // ============================================

// export function useBatchList(filters?: BatchFilters) {
//   const { user, profile } = useAuth();
//   const [batches, setBatches] = useState<BatchListItem[]>([]);
//   const [stats, setStats] = useState<DashboardStats>({
//     totalBatches: 0,
//     activeBatches: 0,
//     totalStudents: 0,
//     avgAttendance: 0,
//   });
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState<string | null>(null);

//   // ============================================
//   // FETCH BATCHES
//   // ============================================
//   const fetchBatches = useCallback(async () => {
//     try {
//       setLoading(true);
//       setError(null);

//       console.log('[useBatchList] Fetching batches...');

//       // Build query
//       let query = supabase
//         .from('batches')
//         .select(`
//           *,
//           course:courses!batches_course_id_fkey(id, title, category),
//           teacher:user_profiles!batches_teacher_id_fkey(id, name, email, avatar_url),
//           stats:batch_stats(*)
//         `)
//         .order('created_at', { ascending: false });

//       // Apply filters
//       if (filters?.status && filters.status.length > 0) {
//         query = query.in('status', filters.status);
//       }

//       if (filters?.teacher_id) {
//         query = query.eq('teacher_id', filters.teacher_id);
//       }

//       if (filters?.course_id) {
//         query = query.eq('course_id', filters.course_id);
//       }

//       if (filters?.search) {
//         query = query.ilike('name', `%${filters.search}%`);
//       }

//       // Apply role-based filtering
//       if (profile?.role === 'teacher') {
//         query = query.eq('teacher_id', user?.id);
//       }

//       const { data, error: fetchError } = await query;

//       if (fetchError) throw fetchError;

//       console.log('[useBatchList] ✓ Fetched batches:', data?.length);

//       // Transform data
//       const transformedBatches = (data || []).map((batch: any) => {
//         return transformBatchToListItem({
//           ...batch,
//           course: batch.course,
//           teacher: batch.teacher,
//           stats: batch.stats?.[0] || null,
//         });
//       });

//       setBatches(transformedBatches);

//       // Calculate dashboard stats
//       await fetchDashboardStats();
//     } catch (err: any) {
//       console.error('[useBatchList] Error fetching batches:', err);
//       setError(err.message || 'Failed to fetch batches');
//     } finally {
//       setLoading(false);
//     }
//   }, [filters, user, profile]);

//   // ============================================
//   // FETCH DASHBOARD STATS
//   // ============================================
//   const fetchDashboardStats = async () => {
//     try {
//       // Get total batches count
//       const { count: totalCount, error: totalError } = await supabase
//         .from('batches')
//         .select('*', { count: 'exact', head: true });

//       if (totalError) throw totalError;

//       // Get active batches count
//       const { count: activeCount, error: activeError } = await supabase
//         .from('batches')
//         .select('*', { count: 'exact', head: true })
//         .eq('status', 'active');

//       if (activeError) throw activeError;

//       // Get total students and avg attendance from stats
//       const { data: statsData, error: statsError } = await supabase
//         .from('batch_stats')
//         .select('active_students, average_attendance');

//       if (statsError) throw statsError;

//       const totalStudents = statsData?.reduce((sum, stat) => sum + stat.active_students, 0) || 0;
//       const avgAttendance =
//         statsData && statsData.length > 0
//           ? statsData.reduce((sum, stat) => sum + stat.average_attendance, 0) / statsData.length
//           : 0;

//       setStats({
//         totalBatches: totalCount || 0,
//         activeBatches: activeCount || 0,
//         totalStudents,
//         avgAttendance: Math.round(avgAttendance),
//       });

//       console.log('[useBatchList] ✓ Stats calculated');
//     } catch (err) {
//       console.error('[useBatchList] Error fetching stats:', err);
//     }
//   };

//   // ============================================
//   // CREATE BATCH
//   // ============================================
//   const createBatch = async (formData: BatchFormData): Promise<Batch> => {
//     try {
//       console.log('[useBatchList] Creating batch...', formData);

//       const { data, error } = await supabase
//         .from('batches')
//         .insert({
//           ...formData,
//           created_by: user?.id,
//         })
//         .select()
//         .single();

//       if (error) throw error;

//       console.log('[useBatchList] ✓ Batch created:', data.id);

//       // Refresh list
//       await fetchBatches();

//       return data;
//     } catch (err: any) {
//       console.error('[useBatchList] Error creating batch:', err);
//       throw new Error(err.message || 'Failed to create batch');
//     }
//   };

//   // ============================================
//   // UPDATE BATCH
//   // ============================================
//   const updateBatch = async (batchId: string, updates: Partial<BatchFormData>): Promise<Batch> => {
//     try {
//       console.log('[useBatchList] Updating batch:', batchId);

//       const { data, error } = await supabase
//         .from('batches')
//         .update(updates)
//         .eq('id', batchId)
//         .select()
//         .single();

//       if (error) throw error;

//       console.log('[useBatchList] ✓ Batch updated');

//       // Refresh list
//       await fetchBatches();

//       return data;
//     } catch (err: any) {
//       console.error('[useBatchList] Error updating batch:', err);
//       throw new Error(err.message || 'Failed to update batch');
//     }
//   };

//   // ============================================
//   // DELETE BATCH
//   // ============================================
//   const deleteBatch = async (batchId: string): Promise<void> => {
//     try {
//       console.log('[useBatchList] Deleting batch:', batchId);

//       const { error } = await supabase.from('batches').delete().eq('id', batchId);

//       if (error) throw error;

//       console.log('[useBatchList] ✓ Batch deleted');

//       // Refresh list
//       await fetchBatches();
//     } catch (err: any) {
//       console.error('[useBatchList] Error deleting batch:', err);
//       throw new Error(err.message || 'Failed to delete batch');
//     }
//   };

//   // ============================================
//   // GET SINGLE BATCH
//   // ============================================
//   const getBatch = async (batchId: string): Promise<BatchWithDetails | null> => {
//     try {
//       console.log('[useBatchList] Fetching batch:', batchId);

//       const { data, error } = await supabase
//         .from('batches')
//         .select(`
//           *,
//           course:courses!batches_course_id_fkey(id, title, category, description),
//           teacher:user_profiles!batches_teacher_id_fkey(id, name, email, avatar_url),
//           stats:batch_stats(*)
//         `)
//         .eq('id', batchId)
//         .single();

//       if (error) throw error;

//       return {
//         ...data,
//         course: data.course,
//         teacher: data.teacher,
//         stats: data.stats?.[0] || null,
//       };
//     } catch (err: any) {
//       console.error('[useBatchList] Error fetching batch:', err);
//       return null;
//     }
//   };

//   // ============================================
//   // INITIAL LOAD
//   // ============================================
//   useEffect(() => {
//     if (user) {
//       fetchBatches();
//     }
//   }, [fetchBatches, user]);

//   // ============================================
//   // RETURN
//   // ============================================
//   return {
//     batches,
//     stats,
//     loading,
//     error,
//     refetch: fetchBatches,
//     createBatch,
//     updateBatch,
//     deleteBatch,
//     getBatch,
//   };
// }

import { useState, useEffect, useCallback } from 'react';
import { supabase } from '../lib/supabaseClient';
import { useAuth } from '../contexts/AuthContext';
import {
  Batch,
  BatchWithDetails,
  BatchListItem,
  DashboardStats,
  BatchFormData,
  BatchFilters,
  BatchStats,
} from '../types/batchList.types';

// ============================================
// HELPER FUNCTIONS
// ============================================

// NEW: Get student profile ID from auth user ID
async function fetchStudentProfileId(authUserId: string): Promise<string | null> {
  console.log('[fetchStudentProfileId] Looking up student profile for auth user:', authUserId);
  
  const { data, error } = await supabase
    .from('students')
    .select('id')
    .eq('user_id', authUserId)
    .single();

  if (error) {
    console.error('[fetchStudentProfileId] Error:', error);
    return null;
  }

  if (!data) {
    console.error('[fetchStudentProfileId] No student profile found');
    return null;
  }

  console.log('[fetchStudentProfileId] ✓ Found student profile ID:', data.id);
  return data.id;
}

// UPDATED: Now accepts student profile ID (not auth user ID)
async function fetchStudentBatches(studentProfileId: string): Promise<string[]> {
  console.log('[fetchStudentBatches] Querying enrollments for student ID:', studentProfileId);
  
  const { data, error } = await supabase
    .from('batch_enrollments')
    .select('batch_id')
    .eq('student_id', studentProfileId)
    .eq('status', 'active');

  if (error) {
    console.error('[fetchStudentBatches] Error:', error);
    throw error;
  }

  const batchIds = data?.map(e => e.batch_id) || [];
  console.log('[fetchStudentBatches] ✓ Enrolled in batches:', batchIds);
  return batchIds;
}

function formatScheduleDisplay(days: string[], startTime: string, endTime: string): string {
  const dayAbbr = days.map(d => d.substring(0, 3)).join(', ');
  const start = formatTime(startTime);
  const end = formatTime(endTime);
  return `${dayAbbr} • ${start} - ${end}`;
}

function formatTime(time: string): string {
  const [hours, minutes] = time.split(':');
  const hour = parseInt(hours);
  const ampm = hour >= 12 ? 'PM' : 'AM';
  const displayHour = hour % 12 || 12;
  return `${displayHour}:${minutes} ${ampm}`;
}

function formatNextClass(stats: BatchStats | null, batch: Batch): string {
  if (!stats?.next_class_date || !stats.next_class_time) {
    return 'No upcoming class';
  }

  const classDate = new Date(stats.next_class_date);
  const today = new Date();
  const tomorrow = new Date(today);
  tomorrow.setDate(tomorrow.getDate() + 1);

  today.setHours(0, 0, 0, 0);
  tomorrow.setHours(0, 0, 0, 0);
  classDate.setHours(0, 0, 0, 0);

  const time = formatTime(stats.next_class_time);

  if (classDate.getTime() === today.getTime()) {
    return `Today at ${time}`;
  } else if (classDate.getTime() === tomorrow.getTime()) {
    return `Tomorrow at ${time}`;
  } else {
    const dayName = classDate.toLocaleDateString('en-US', { weekday: 'long' });
    return `${dayName} at ${time}`;
  }
}

function formatDuration(duration: string | null): string {
  if (!duration) return '0:00';

  const match = duration.match(/(\d+):(\d+):(\d+)/);
  if (match) {
    const [, hours, minutes] = match;
    if (parseInt(hours) > 0) {
      return `${parseInt(hours)}:${minutes}:${match[3]}`;
    }
    return `${parseInt(minutes)}:${match[3]}`;
  }

  return duration;
}

function transformBatchToListItem(batch: BatchWithDetails): BatchListItem {
  return {
    id: batch.id,
    name: batch.name,
    course: batch.course?.title || 'Unknown Course',
    schedule: formatScheduleDisplay(batch.schedule_days, batch.start_time, batch.end_time),
    startDate: new Date(batch.start_date).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    }),
    endDate: new Date(batch.end_date).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    }),
    students: batch.stats?.active_students || 0,
    capacity: batch.capacity,
    teacher: batch.teacher?.name || 'Unknown Teacher',
    status: batch.status,
    attendance: batch.stats?.average_attendance || 0,
    nextClass: formatNextClass(batch.stats || null, batch),
    progress: batch.stats?.progress_percentage || 0,
    latestLesson: batch.stats?.latest_lesson_title
      ? {
          title: batch.stats.latest_lesson_title,
          date: new Date(batch.stats.latest_lesson_date || '').toLocaleDateString('en-US', {
            day: 'numeric',
            month: 'short',
            year: 'numeric',
          }),
          duration: formatDuration(batch.stats.latest_lesson_duration),
        }
      : null,
  };
}

// ============================================
// MAIN HOOK
// ============================================

export function useBatchList(filters?: BatchFilters) {
  const { user, profile } = useAuth();
  const [batches, setBatches] = useState<BatchListItem[]>([]);
  const [stats, setStats] = useState<DashboardStats>({
    totalBatches: 0,
    activeBatches: 0,
    totalStudents: 0,
    avgAttendance: 0,
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // ============================================
  // FETCH BATCHES
  // ============================================
  const fetchBatches = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);

      console.log('[useBatchList] ===== FETCHING BATCHES =====');
      console.log('[useBatchList] User ID:', user?.id);
      console.log('[useBatchList] User Role:', profile?.role);

      let query = supabase
        .from('batches')
        .select(`
          *,
          course:courses!batches_course_id_fkey(id, title, category),
          teacher:user_profiles!batches_teacher_id_fkey(id, name, email, avatar_url),
          stats:batch_stats(*)
        `)
        .order('created_at', { ascending: false });

      // Apply filters
      if (filters?.status && filters.status.length > 0) {
        query = query.in('status', filters.status);
      }

      if (filters?.teacher_id) {
        query = query.eq('teacher_id', filters.teacher_id);
      }

      if (filters?.course_id) {
        query = query.eq('course_id', filters.course_id);
      }

      if (filters?.search) {
        query = query.ilike('name', `%${filters.search}%`);
      }

      // ============================================
      // ROLE-BASED FILTERING (THE FIX IS HERE)
      // ============================================
      if (profile?.role === 'teacher') {
        console.log('[useBatchList] Filtering for teacher:', user?.id);
        query = query.eq('teacher_id', user?.id);
      } else if (profile?.role === 'student') {
        console.log('[useBatchList] 🎓 Student role detected');
        console.log('[useBatchList] Auth user ID:', user?.id);

        // STEP 1: Get student profile ID from auth user ID
        const studentProfileId = await fetchStudentProfileId(user?.id || '');

        if (!studentProfileId) {
          console.error('[useBatchList] ❌ No student profile found for this auth user');
          setError('Student profile not found. Please contact administrator.');
          setBatches([]);
          setStats({ totalBatches: 0, activeBatches: 0, totalStudents: 0, avgAttendance: 0 });
          setLoading(false);
          return;
        }

        console.log('[useBatchList] Student profile ID:', studentProfileId);

        // STEP 2: Get enrolled batch IDs using student profile ID
        const enrolledBatchIds = await fetchStudentBatches(studentProfileId);

        if (enrolledBatchIds.length === 0) {
          console.log('[useBatchList] ⚠️ No active enrollments found');
          setBatches([]);
          setStats({ totalBatches: 0, activeBatches: 0, totalStudents: 0, avgAttendance: 0 });
          setLoading(false);
          return;
        }

        console.log('[useBatchList] Filtering batches by enrolled IDs:', enrolledBatchIds);
        query = query.in('id', enrolledBatchIds);
      } else {
        console.log('[useBatchList] Admin role - showing all batches');
      }

      // Execute query
      const { data, error: fetchError } = await query;

      if (fetchError) throw fetchError;

      console.log('[useBatchList] ✓ Fetched batches:', data?.length);

      // Transform data
      const transformedBatches = (data || []).map((batch: any) => {
        return transformBatchToListItem({
          ...batch,
          course: batch.course,
          teacher: batch.teacher,
          stats: batch.stats?.[0] || null,
        });
      });

      setBatches(transformedBatches);
      await fetchDashboardStats();
    } catch (err: any) {
      console.error('[useBatchList] ❌ Error fetching batches:', err);
      setError(err.message || 'Failed to fetch batches');
    } finally {
      setLoading(false);
      console.log('[useBatchList] ===== FETCH COMPLETE =====');
    }
  }, [filters, user, profile]);

  // ============================================
  // FETCH DASHBOARD STATS
  // ============================================
  const fetchDashboardStats = async () => {
    try {
      const { count: totalCount, error: totalError } = await supabase
        .from('batches')
        .select('*', { count: 'exact', head: true });

      if (totalError) throw totalError;

      const { count: activeCount, error: activeError } = await supabase
        .from('batches')
        .select('*', { count: 'exact', head: true })
        .eq('status', 'active');

      if (activeError) throw activeError;

      const { data: statsData, error: statsError } = await supabase
        .from('batch_stats')
        .select('active_students, average_attendance');

      if (statsError) throw statsError;

      const totalStudents = statsData?.reduce((sum, stat) => sum + stat.active_students, 0) || 0;
      const avgAttendance =
        statsData && statsData.length > 0
          ? statsData.reduce((sum, stat) => sum + stat.average_attendance, 0) / statsData.length
          : 0;

      setStats({
        totalBatches: totalCount || 0,
        activeBatches: activeCount || 0,
        totalStudents,
        avgAttendance: Math.round(avgAttendance),
      });

      console.log('[useBatchList] ✓ Stats calculated');
    } catch (err) {
      console.error('[useBatchList] Error fetching stats:', err);
    }
  };

  // ============================================
  // CREATE BATCH
  // ============================================
  const createBatch = async (formData: BatchFormData): Promise<Batch> => {
    try {
      console.log('[useBatchList] Creating batch...', formData);

      const { data, error } = await supabase
        .from('batches')
        .insert({
          ...formData,
          created_by: user?.id,
        })
        .select()
        .single();

      if (error) throw error;

      console.log('[useBatchList] ✓ Batch created:', data.id);
      await fetchBatches();

      return data;
    } catch (err: any) {
      console.error('[useBatchList] Error creating batch:', err);
      throw new Error(err.message || 'Failed to create batch');
    }
  };

  // ============================================
  // UPDATE BATCH
  // ============================================
  const updateBatch = async (batchId: string, updates: Partial<BatchFormData>): Promise<Batch> => {
    try {
      console.log('[useBatchList] Updating batch:', batchId);

      const { data, error } = await supabase
        .from('batches')
        .update(updates)
        .eq('id', batchId)
        .select()
        .single();

      if (error) throw error;

      console.log('[useBatchList] ✓ Batch updated');
      await fetchBatches();

      return data;
    } catch (err: any) {
      console.error('[useBatchList] Error updating batch:', err);
      throw new Error(err.message || 'Failed to update batch');
    }
  };

  // ============================================
  // DELETE BATCH
  // ============================================
  const deleteBatch = async (batchId: string): Promise<void> => {
    try {
      console.log('[useBatchList] Deleting batch:', batchId);

      const { error } = await supabase.from('batches').delete().eq('id', batchId);

      if (error) throw error;

      console.log('[useBatchList] ✓ Batch deleted');
      await fetchBatches();
    } catch (err: any) {
      console.error('[useBatchList] Error deleting batch:', err);
      throw new Error(err.message || 'Failed to delete batch');
    }
  };

  // ============================================
  // GET SINGLE BATCH
  // ============================================
  const getBatch = async (batchId: string): Promise<BatchWithDetails | null> => {
    try {
      console.log('[useBatchList] Fetching batch:', batchId);

      const { data, error } = await supabase
        .from('batches')
        .select(`
          *,
          course:courses!batches_course_id_fkey(id, title, category, description),
          teacher:user_profiles!batches_teacher_id_fkey(id, name, email, avatar_url),
          stats:batch_stats(*)
        `)
        .eq('id', batchId)
        .single();

      if (error) throw error;

      return {
        ...data,
        course: data.course,
        teacher: data.teacher,
        stats: data.stats?.[0] || null,
      };
    } catch (err: any) {
      console.error('[useBatchList] Error fetching batch:', err);
      return null;
    }
  };

  // ============================================
  // INITIAL LOAD
  // ============================================
  useEffect(() => {
    if (user) {
      fetchBatches();
    }
  }, [fetchBatches, user]);

  // ============================================
  // RETURN
  // ============================================
  return {
    batches,
    stats,
    loading,
    error,
    refetch: fetchBatches,
    createBatch,
    updateBatch,
    deleteBatch,
    getBatch,
  };
}
