// src/hooks/useSchedule.ts

import { useState, useEffect, useCallback } from 'react';
import { supabase } from '../lib/supabaseClient';
import { useAuth } from '../contexts/AuthContext';

export interface Schedule {
  id: string;
  batch_id: string;
  course_id: string;
  teacher_id: string;
  title: string;
  description?: string;
  schedule_date: string;
  start_time: string;
  end_time: string;
  duration_minutes?: number;
  room: string;
  location_details?: string;
  schedule_type: 'class' | 'exam' | 'workshop' | 'seminar' | 'event';
  status: 'scheduled' | 'ongoing' | 'completed' | 'cancelled' | 'rescheduled';
  total_students: number;
  present_count: number;
  absent_count: number;
  notes?: string;
  materials_url?: string[];
  recording_url?: string;
  created_by: string;
  created_at: string;
  updated_at: string;
  cancelled_at?: string;
  cancellation_reason?: string;
}

export interface ScheduleDetailed extends Schedule {
  batch_name: string;
  course_title: string;
  teacher_name: string;
  teacher_email: string;
}

export interface ScheduleFormData {
  batch_id: string;
  course_id: string;
  teacher_id: string;
  title: string;
  description?: string;
  schedule_date: string;
  start_time: string;
  end_time: string;
  room: string;
  location_details?: string;
  schedule_type: 'class' | 'exam' | 'workshop' | 'seminar' | 'event';
  notes?: string;
  total_students?: number;
}

export interface ScheduleFilters {
  batch_id?: string;
  course_id?: string;
  teacher_id?: string;
  schedule_type?: string;
  status?: string;
  start_date?: string;
  end_date?: string;
}

export interface ScheduleStats {
  total_classes: number;
  active_now: number;
  upcoming: number;
  completed: number;
  total_students: number;
}

export interface BatchOption {
  id: string;
  name: string;
  course_id: string;
  teacher_id: string;
}

export interface CourseOption {
  id: string;
  title: string;
  instructor_id?: string;
}

export interface TeacherOption {
  id: string;
  name: string;
  email: string;
}

export function useSchedule() {
  const { user, profile } = useAuth();
  const [schedules, setSchedules] = useState<ScheduleDetailed[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // ============================================
  // FETCH SCHEDULES
  // ============================================
  const fetchSchedules = useCallback(async (filters?: ScheduleFilters) => {
    try {
      setLoading(true);
      setError(null);

      let query = supabase
        .from('schedules_detailed')
        .select('*')
        .order('schedule_date', { ascending: true })
        .order('start_time', { ascending: true });

      // Apply filters
      if (filters?.batch_id) {
        query = query.eq('batch_id', filters.batch_id);
      }
      if (filters?.course_id) {
        query = query.eq('course_id', filters.course_id);
      }
      if (filters?.teacher_id) {
        query = query.eq('teacher_id', filters.teacher_id);
      }
      if (filters?.schedule_type) {
        query = query.eq('schedule_type', filters.schedule_type);
      }
      if (filters?.status) {
        query = query.eq('status', filters.status);
      }
      if (filters?.start_date) {
        query = query.gte('schedule_date', filters.start_date);
      }
      if (filters?.end_date) {
        query = query.lte('schedule_date', filters.end_date);
      }

      const { data, error: fetchError } = await query;

      if (fetchError) throw fetchError;

      setSchedules(data || []);
      return data || [];
    } catch (err: any) {
      console.error('[useSchedule] Fetch error:', err);
      setError(err.message);
      return [];
    } finally {
      setLoading(false);
    }
  }, []);

  // ============================================
  // FETCH TODAY'S SCHEDULES
  // ============================================
  const fetchTodaySchedules = useCallback(async () => {
    const today = new Date().toISOString().split('T')[0];
    return await fetchSchedules({
      start_date: today,
      end_date: today,
    });
  }, [fetchSchedules]);

  // ============================================
  // FETCH WEEK SCHEDULES
  // ============================================
  const fetchWeekSchedules = useCallback(async () => {
    const today = new Date();
    const startOfWeek = new Date(today);
    startOfWeek.setDate(today.getDate() - today.getDay());
    const endOfWeek = new Date(startOfWeek);
    endOfWeek.setDate(startOfWeek.getDate() + 6);

    return await fetchSchedules({
      start_date: startOfWeek.toISOString().split('T')[0],
      end_date: endOfWeek.toISOString().split('T')[0],
    });
  }, [fetchSchedules]);

  // ============================================
  // FETCH SCHEDULE STATS
  // ============================================
  const fetchScheduleStats = useCallback(async (): Promise<ScheduleStats> => {
    try {
      const today = new Date().toISOString().split('T')[0];
      const currentTime = new Date().toTimeString().split(' ')[0];

      // Total classes today
      const { count: totalCount } = await supabase
        .from('schedules')
        .select('*', { count: 'exact', head: true })
        .eq('schedule_date', today)
        .neq('status', 'cancelled');

      // Active now
      const { count: activeCount } = await supabase
        .from('schedules')
        .select('*', { count: 'exact', head: true })
        .eq('schedule_date', today)
        .eq('status', 'ongoing');

      // Upcoming
      const { count: upcomingCount } = await supabase
        .from('schedules')
        .select('*', { count: 'exact', head: true })
        .eq('schedule_date', today)
        .eq('status', 'scheduled')
        .gt('start_time', currentTime);

      // Completed today
      const { count: completedCount } = await supabase
        .from('schedules')
        .select('*', { count: 'exact', head: true })
        .eq('schedule_date', today)
        .eq('status', 'completed');

      // Total students (sum of all students in today's classes)
      const { data: studentData } = await supabase
        .from('schedules')
        .select('total_students')
        .eq('schedule_date', today)
        .neq('status', 'cancelled');

      const totalStudents = studentData?.reduce((sum, s) => sum + (s.total_students || 0), 0) || 0;

      return {
        total_classes: totalCount || 0,
        active_now: activeCount || 0,
        upcoming: upcomingCount || 0,
        completed: completedCount || 0,
        total_students: totalStudents,
      };
    } catch (err) {
      console.error('[useSchedule] Stats fetch error:', err);
      return {
        total_classes: 0,
        active_now: 0,
        upcoming: 0,
        completed: 0,
        total_students: 0,
      };
    }
  }, []);

  // ============================================
  // CREATE SCHEDULE
  // ============================================
  const createSchedule = useCallback(async (data: ScheduleFormData): Promise<Schedule> => {
    try {
      if (!user) throw new Error('User not authenticated');

      const { data: newSchedule, error: insertError } = await supabase
        .from('schedules')
        .insert({
          ...data,
          created_by: user.id,
        })
        .select()
        .single();

      if (insertError) throw insertError;

      return newSchedule;
    } catch (err: any) {
      console.error('[useSchedule] Create error:', err);
      throw err;
    }
  }, [user]);

  // ============================================
  // UPDATE SCHEDULE
  // ============================================
  const updateSchedule = useCallback(async (id: string, updates: Partial<ScheduleFormData>): Promise<Schedule> => {
    try {
      const { data: updatedSchedule, error: updateError } = await supabase
        .from('schedules')
        .update(updates)
        .eq('id', id)
        .select()
        .single();

      if (updateError) throw updateError;

      return updatedSchedule;
    } catch (err: any) {
      console.error('[useSchedule] Update error:', err);
      throw err;
    }
  }, []);

  // ============================================
  // DELETE SCHEDULE
  // ============================================
  const deleteSchedule = useCallback(async (id: string): Promise<void> => {
    try {
      const { error: deleteError } = await supabase
        .from('schedules')
        .delete()
        .eq('id', id);

      if (deleteError) throw deleteError;
    } catch (err: any) {
      console.error('[useSchedule] Delete error:', err);
      throw err;
    }
  }, []);

  // ============================================
  // CANCEL SCHEDULE
  // ============================================
  const cancelSchedule = useCallback(async (id: string, reason: string): Promise<void> => {
    try {
      const { error: updateError } = await supabase
        .from('schedules')
        .update({
          status: 'cancelled',
          cancelled_at: new Date().toISOString(),
          cancellation_reason: reason,
        })
        .eq('id', id);

      if (updateError) throw updateError;
    } catch (err: any) {
      console.error('[useSchedule] Cancel error:', err);
      throw err;
    }
  }, []);

  // ============================================
  // FETCH BATCHES (for dropdown)
  // ============================================
  const fetchBatches = useCallback(async (): Promise<BatchOption[]> => {
    try {
      const { data, error } = await supabase
        .from('batches')
        .select('id, name, course_id, teacher_id')
        .in('status', ['active', 'upcoming'])
        .order('name');

      if (error) throw error;
      return data || [];
    } catch (err) {
      console.error('[useSchedule] Fetch batches error:', err);
      return [];
    }
  }, []);

  // ============================================
  // FETCH COURSES (for dropdown)
  // ============================================
  const fetchCourses = useCallback(async (): Promise<CourseOption[]> => {
    try {
      const { data, error } = await supabase
        .from('courses')
        .select('id, title, instructor_id')
        .eq('status', 'published')
        .order('title');

      if (error) throw error;
      return data || [];
    } catch (err) {
      console.error('[useSchedule] Fetch courses error:', err);
      return [];
    }
  }, []);

  // ============================================
  // FETCH TEACHERS (for dropdown)
  // ============================================
  const fetchTeachers = useCallback(async (): Promise<TeacherOption[]> => {
    try {
      const { data, error } = await supabase
        .from('user_profiles')
        .select('id, name, email')
        .eq('role', 'teacher')
        .order('name');

      if (error) throw error;
      return data || [];
    } catch (err) {
      console.error('[useSchedule] Fetch teachers error:', err);
      return [];
    }
  }, []);

  // ============================================
  // INITIAL LOAD
  // ============================================
  useEffect(() => {
    if (user) {
      fetchTodaySchedules();
    }
  }, [user, fetchTodaySchedules]);

  return {
    schedules,
    loading,
    error,
    fetchSchedules,
    fetchTodaySchedules,
    fetchWeekSchedules,
    fetchScheduleStats,
    createSchedule,
    updateSchedule,
    deleteSchedule,
    cancelSchedule,
    fetchBatches,
    fetchCourses,
    fetchTeachers,
  };
}