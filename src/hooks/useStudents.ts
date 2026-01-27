// hooks/useStudents.ts

import { useState, useEffect, useCallback } from 'react';
import { createClient } from '@supabase/supabase-js';
import { supabase } from '../lib/supabaseClient';
import { useAuth } from '../contexts/AuthContext';
import type {
  Student,
  StudentStatistics,
  StudentFormData,
  StudentFilters,
  Course,
  StudentCourseWithDetails
} from '../types/student';

export function useStudents() {
  const { user, profile } = useAuth();
  const [students, setStudents] = useState<StudentStatistics[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [totalCount, setTotalCount] = useState(0);

  // ============================================
  // FETCH STUDENTS
  // ============================================
  const fetchStudents = useCallback(async (filters?: StudentFilters) => {
    try {
      setLoading(true);
      setError(null);

      let query = supabase
        .from('student_statistics')
        .select('*', { count: 'exact' });

      // Apply filters
      if (filters?.search) {
        query = query.or(`name.ilike.%${filters.search}%,email.ilike.%${filters.search}%`);
      }

      if (filters?.batch) {
        query = query.eq('batch', filters.batch);
      }

      if (filters?.status) {
        query = query.eq('status', filters.status);
      }

      if (filters?.enrollmentDateFrom) {
        query = query.gte('enrollment_date', filters.enrollmentDateFrom);
      }

      if (filters?.enrollmentDateTo) {
        query = query.lte('enrollment_date', filters.enrollmentDateTo);
      }

      // Order by enrollment date (newest first)
      query = query.order('enrollment_date', { ascending: false });

      const { data, error: fetchError, count } = await query;

      if (fetchError) throw fetchError;

      setStudents(data || []);
      setTotalCount(count || 0);
      console.log('[useStudents] ✓ Fetched students:', data?.length);
    } catch (err) {
      console.error('[useStudents] Fetch error:', err);
      setError(err instanceof Error ? err.message : 'Failed to fetch students');
    } finally {
      setLoading(false);
    }
  }, []);

  // ============================================
  // FETCH SINGLE STUDENT
  // ============================================
  const fetchStudentById = useCallback(async (id: string): Promise<Student | null> => {
    try {
      const { data, error } = await supabase
        .from('students')
        .select('*')
        .eq('id', id)
        .single();

      if (error) throw error;
      console.log('[useStudents] ✓ Fetched student:', id);
      return data;
    } catch (err) {
      console.error('[useStudents] Fetch student error:', err);
      setError(err instanceof Error ? err.message : 'Failed to fetch student');
      return null;
    }
  }, []);

  // ============================================
  // FETCH STUDENT COURSES
  // ============================================
  const fetchStudentCourses = useCallback(async (studentId: string): Promise<StudentCourseWithDetails[]> => {
    try {
      const { data, error } = await supabase
        .from('student_courses')
        .select(`
          *,
          course:courses(*)
        `)
        .eq('student_id', studentId)
        .order('enrolled_at', { ascending: false });

      if (error) throw error;
      console.log('[useStudents] ✓ Fetched student courses:', data?.length);
      return data || [];
    } catch (err) {
      console.error('[useStudents] Fetch student courses error:', err);
      return [];
    }
  }, []);

  // ============================================
  // FETCH ALL COURSES (for dropdown)
  // ============================================
  const fetchCourses = useCallback(async (): Promise<Course[]> => {
    try {
      const { data, error } = await supabase
        .from('courses')
        .select('*')
        .eq('status', 'published')
        .order('title');

      if (error) throw error;
      console.log('[useStudents] ✓ Fetched courses:', data?.length);
      return data || [];
    } catch (err) {
      console.error('[useStudents] Fetch courses error:', err);
      return [];
    }
  }, []);

  // ============================================
  // CREATE STUDENT
  // ============================================
  const createStudent = useCallback(async (formData: StudentFormData): Promise<Student | null> => {
    try {
      if (!user) throw new Error('Not authenticated');

      const { course_ids, ...studentData } = formData;

      // Create student
      const { data: student, error: studentError } = await supabase
        .from('students')
        .insert({
          ...studentData,
          created_by: user.id,
          updated_by: user.id,
        })
        .select()
        .single();

      if (studentError) throw studentError;
      console.log('[useStudents] ✓ Created student:', student.id);

      // Enroll in courses if any selected
      if (course_ids && course_ids.length > 0) {
        const enrollments = course_ids.map(course_id => ({
          student_id: student.id,
          course_id: course_id,
          status: 'enrolled',
          completion_rate: 0,
        }));

        const { error: enrollError } = await supabase
          .from('student_courses')
          .insert(enrollments);

        if (enrollError) {
          console.error('[useStudents] Enrollment error:', enrollError);
          console.log("FULL ERROR:", JSON.stringify(error, null, 2));

        } else {
          console.log('[useStudents] ✓ Enrolled in courses:', course_ids.length);
        }
      }

      // Refresh the list
      await fetchStudents();
      return student;
    } catch (err) {
      console.error('[useStudents] Create error:', err);
      setError(err instanceof Error ? err.message : 'Failed to create student');
      return null;
    }
  }, [user, fetchStudents]);

  // ============================================
  // UPDATE STUDENT
  // ============================================
  const updateStudent = useCallback(async (
    id: string,
    formData: Partial<StudentFormData>
  ): Promise<Student | null> => {
    try {
      if (!user) throw new Error('Not authenticated');

      const { course_ids, ...studentData } = formData;

      // Update student
      const { data: student, error: studentError } = await supabase
        .from('students')
        .update({
          ...studentData,
          updated_by: user.id,
        })
        .eq('id', id)
        .select()
        .single();

      if (studentError) throw studentError;
      console.log('[useStudents] ✓ Updated student:', id);

      // Update course enrollments if provided
      if (course_ids !== undefined) {
        // Get current enrollments
        const { data: currentEnrollments } = await supabase
          .from('student_courses')
          .select('course_id')
          .eq('student_id', id);

        const currentCourseIds = currentEnrollments?.map(e => e.course_id) || [];

        // Find courses to add and remove
        const coursesToAdd = course_ids.filter(cid => !currentCourseIds.includes(cid));
        const coursesToRemove = currentCourseIds.filter(cid => !course_ids.includes(cid));

        // Add new enrollments
        if (coursesToAdd.length > 0) {
          const newEnrollments = coursesToAdd.map(course_id => ({
            student_id: id,
            course_id: course_id,
            status: 'enrolled',
            completion_rate: 0,
          }));

          await supabase.from('student_courses').insert(newEnrollments);
          console.log('[useStudents] ✓ Added courses:', coursesToAdd.length);
        }

        // Remove old enrollments
        if (coursesToRemove.length > 0) {
          await supabase
            .from('student_courses')
            .delete()
            .eq('student_id', id)
            .in('course_id', coursesToRemove);
          console.log('[useStudents] ✓ Removed courses:', coursesToRemove.length);
        }
      }

      // Refresh the list
      await fetchStudents();
      return student;
    } catch (err) {
      console.error('[useStudents] Update error:', err);
      setError(err instanceof Error ? err.message : 'Failed to update student');
      return null;
    }
  }, [user, fetchStudents]);

  // ============================================
  // DELETE STUDENT
  // ============================================
  const deleteStudent = useCallback(async (id: string): Promise<boolean> => {
    try {
      const { error } = await supabase
        .from('students')
        .delete()
        .eq('id', id);

      if (error) throw error;
      console.log('[useStudents] ✓ Deleted student:', id);

      // Refresh the list
      await fetchStudents();
      return true;
    } catch (err) {
      console.error('[useStudents] Delete error:', err);
      setError(err instanceof Error ? err.message : 'Failed to delete student');
      return false;
    }
  }, [fetchStudents]);

  // ============================================
  // CREATE STUDENT CREDENTIALS
  // ============================================
  const createStudentCredentials = useCallback(async (student: StudentStatistics) => {
    try {
      // 1. Generate Password
      const password = Math.random().toString(36).slice(-8); // Simple random password

      // 2. Create Temp Client (Secondary Client)
      // We use a separate client to sign up the new user so we don't log out the admin
      const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
      const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

      if (!supabaseUrl || !supabaseAnonKey) {
        throw new Error('Missing Supabase environment variables');
      }

      // @ts-ignore
      const tempClient = createClient(supabaseUrl, supabaseAnonKey, {
        auth: {
          autoRefreshToken: false,
          persistSession: false,
          detectSessionInUrl: false,
          storage: {
            getItem: () => null,
            setItem: () => { },
            removeItem: () => { },
          }
        }
      });

      // 3. Create Auth User
      const { data: authData, error: authError } = await tempClient.auth.signUp({
        email: student.email,
        password: password,
      });

      if (authError) throw authError;
      if (!authData.user) throw new Error('Failed to create auth user');

      const userId = authData.user.id;

      // 4. Create Profile (Admin Scope using main client)
      // Insert into user_profiles
      const { error: profileError } = await supabase
        .from('user_profiles')
        .insert({
          id: userId,
          role: 'student',
          name: student.name,
          email: student.email,
        });

      if (profileError) {
        console.error('Profile creation error:', profileError);
        // Don't throw here immediately? Actually profile is needed.
        throw profileError;
      }

      // 5. Link Student Record and Store Password
      const { error: linkError } = await supabase
        .from('students')
        .update({
          user_id: userId,
          password_text: password
        })
        .eq('id', student.id);

      if (linkError) throw linkError;

      // Refresh data
      await fetchStudents();

      return { email: student.email, password };

    } catch (err) {
      console.error('[useStudents] Credential creation error:', err);

      // Handle "User already registered" by clearing old auth user and retrying
      if (err instanceof Error && err.message.includes('User already registered')) {
        try {
          console.log('[useStudents] User exists, deleting old auth record...');
          const { error: deleteError } = await supabase.rpc('delete_user_by_email', {
            email_input: student.email
          });

          if (deleteError) throw deleteError;

          // RE-RUN LOGIC
          const retryPassword = Math.random().toString(36).slice(-8);

          // Create Temp Client (Secondary Client) AGAIN
          const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
          const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

          // @ts-ignore
          const tempClient = createClient(supabaseUrl, supabaseAnonKey, {
            auth: {
              autoRefreshToken: false,
              persistSession: false,
              detectSessionInUrl: false,
              storage: { getItem: () => null, setItem: () => { }, removeItem: () => { } }
            }
          });

          const { data: authData, error: authError } = await tempClient.auth.signUp({
            email: student.email,
            password: retryPassword,
          });

          if (authError) throw authError;
          if (!authData.user) throw new Error('Failed to create auth user');

          const userId = authData.user.id;

          // 4. Create Profile
          const { error: profileError } = await supabase
            .from('user_profiles')
            .insert({
              id: userId,
              role: 'student',
              name: student.name,
              email: student.email,
            });

          if (profileError) console.error('Profile creation error:', profileError);

          // 5. Link Student Record
          const { error: linkError } = await supabase
            .from('students')
            .update({
              user_id: userId,
              password_text: retryPassword
            })
            .eq('id', student.id);

          if (linkError) throw linkError;
          await fetchStudents();
          return { email: student.email, password: retryPassword };

        } catch (retryErr) {
          console.error('[useStudents] Retry failed:', retryErr);
          throw retryErr;
        }
      }

      let msg = 'Failed to create credentials';
      if (err instanceof Error) {
        msg = err.message;
      }
      setError(msg);
      throw new Error(msg);
    }
  }, [fetchStudents]);

  // ============================================
  // FETCH STUDENT CREDENTIALS
  // ============================================
  const fetchStudentCredentials = useCallback(async (studentId: string) => {
    try {
      const { data, error } = await supabase
        .from('students')
        .select('email, password_text')
        .eq('id', studentId)
        .single();

      if (error) throw error;

      if (data && data.password_text) {
        return {
          email: data.email,
          password: data.password_text
        };
      }
      return null;
    } catch (err) {
      console.error('[useStudents] Fetch credentials error:', err);
      return null;
    }
  }, []);

  // ============================================
  // GET BATCHES (for filters)
  // ============================================
  const fetchBatches = useCallback(async (): Promise<string[]> => {
    try {
      const { data, error } = await supabase
        .from('students')
        .select('batch')
        .order('batch');

      if (error) throw error;

      // Get unique batches
      const uniqueBatches = [...new Set(data.map(item => item.batch))];
      return uniqueBatches;
    } catch (err) {
      console.error('[useStudents] Fetch batches error:', err);
      return [];
    }
  }, []);

  // ============================================
  // INITIAL LOAD
  // ============================================
  useEffect(() => {
    if (profile) {
      fetchStudents();
    }
  }, [profile, fetchStudents]);

  return {
    students,
    loading,
    error,
    totalCount,
    fetchStudents,
    fetchStudentById,
    fetchStudentCourses,
    fetchCourses,
    createStudent,
    updateStudent,
    deleteStudent,
    fetchBatches,
    createStudentCredentials,
    fetchStudentCredentials,
  };
}
