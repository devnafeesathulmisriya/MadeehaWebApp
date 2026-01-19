// // hooks/useManageStudents.ts
// import { useState, useEffect, useCallback } from 'react';
// import { supabase } from '../lib/supabaseClient';
// import { useAuth } from '../contexts/AuthContext';

// // ============================================
// // TYPES
// // ============================================

// export interface StudentForEnrollment {
//   id: string;
//   name: string;
//   email: string;
//   phone: string | null;
//   avatar_url: string | null;
//   enrollment_date: string;
//   status: string;
//   batch: string;
//   user_id: string | null;
// }

// export interface EnrolledStudent {
//   id: string;
//   batch_id: string;
//   student_id: string;
//   status: string;
//   completion_percentage: number;
//   enrolled_at: string;
//   completed_at: string | null;
//   withdrawn_at: string | null;
//   student: {
//     id: string;
//     name: string;
//     email: string;
//     avatar_url: string | null;
//   };
// }

// export interface BatchForManagement {
//   id: string;
//   name: string;
//   course_id: string;
//   capacity: number;
//   status: string;
//   course: {
//     id: string;
//     title: string;
//   };
// }

// export interface EnrollmentStats {
//   currentEnrollments: number;
//   remainingCapacity: number;
//   capacityPercentage: number;
// }

// // ============================================
// // CUSTOM HOOK
// // ============================================

// export function useManageStudents(batchId: string) {
//   const { user } = useAuth();
  
//   // State
//   const [batch, setBatch] = useState<BatchForManagement | null>(null);
//   const [availableStudents, setAvailableStudents] = useState<StudentForEnrollment[]>([]);
//   const [enrolledStudents, setEnrolledStudents] = useState<EnrolledStudent[]>([]);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState<string | null>(null);

//   // ============================================
//   // FETCH BATCH DETAILS
//   // ============================================
//   const fetchBatchDetails = useCallback(async () => {
//     try {
//       console.log('[useManageStudents] Fetching batch details:', batchId);

//       const { data, error } = await supabase
//         .from('batches')
//         .select(`
//           id,
//           name,
//           course_id,
//           capacity,
//           status,
//           course:courses!batches_course_id_fkey(id, title)
//         `)
//         .eq('id', batchId)
//         .single();

//       if (error) throw error;

//       console.log('[useManageStudents] ✓ Batch fetched:', data.name);
//       return data as BatchForManagement;
//     } catch (err: any) {
//       console.error('[useManageStudents] Error fetching batch:', err);
//       throw new Error('Failed to fetch batch details');
//     }
//   }, [batchId]);

//   // ============================================
//   // FETCH AVAILABLE STUDENTS
//   // ============================================
//   const fetchAvailableStudents = useCallback(async (courseId: string) => {
//     try {
//       console.log('[useManageStudents] Fetching available students for course:', courseId);

//       // Get students enrolled in the course who are NOT in this batch
//       const { data, error } = await supabase
//         .from('students')
//         .select(`
//           id,
//           name,
//           email,
//           phone,
//           avatar_url,
//           enrollment_date,
//           status,
//           batch,
//           user_id
//         `)
//         .eq('status', 'active')
//         .order('name');

//       if (error) throw error;

//       // Filter students who are enrolled in the course
//       const { data: courseEnrollments, error: enrollmentError } = await supabase
//         .from('student_courses')
//         .select('student_id')
//         .eq('course_id', courseId)
//         .eq('status', 'enrolled');

//       if (enrollmentError) throw enrollmentError;

//       const enrolledStudentIds = new Set(courseEnrollments.map(e => e.student_id));

//       // Get students already in this batch
//       const { data: batchEnrollments, error: batchError } = await supabase
//         .from('batch_enrollments')
//         .select('student_id')
//         .eq('batch_id', batchId);

//       if (batchError) throw batchError;

//       const alreadyEnrolledIds = new Set(batchEnrollments.map(e => e.student_id));

//       // Filter: must be in course, not already in batch
//       const availableStudents = (data || []).filter(student => 
//         enrolledStudentIds.has(student.id) && !alreadyEnrolledIds.has(student.id)
//       );

//       console.log('[useManageStudents] ✓ Available students:', availableStudents.length);
//       return availableStudents as StudentForEnrollment[];
//     } catch (err: any) {
//       console.error('[useManageStudents] Error fetching available students:', err);
//       throw new Error('Failed to fetch available students');
//     }
//   }, [batchId]);

//   // ============================================
//   // FETCH ENROLLED STUDENTS
//   // ============================================
//   const fetchEnrolledStudents = useCallback(async () => {
//     try {
//       console.log('[useManageStudents] Fetching enrolled students...');

//       const { data, error } = await supabase
//         .from('batch_enrollments')
//         .select(`
//           id,
//           batch_id,
//           student_id,
//           status,
//           completion_percentage,
//           enrolled_at,
//           completed_at,
//           withdrawn_at,
//           student:students!batch_enrollments_student_id_fkey(
//             id,
//             name,
//             email,
//             avatar_url
//           )
//         `)
//         .eq('batch_id', batchId)
//         .in('status', ['active', 'suspended'])
//         .order('enrolled_at', { ascending: false });

//       if (error) throw error;

//       console.log('[useManageStudents] ✓ Enrolled students:', data?.length || 0);
//       return (data || []) as EnrolledStudent[];
//     } catch (err: any) {
//       console.error('[useManageStudents] Error fetching enrolled students:', err);
//       throw new Error('Failed to fetch enrolled students');
//     }
//   }, [batchId]);

//   // ============================================
//   // LOAD ALL DATA
//   // ============================================
//   const loadData = useCallback(async () => {
//     try {
//       setLoading(true);
//       setError(null);

//       // Fetch batch details
//       const batchData = await fetchBatchDetails();
//       setBatch(batchData);

//       // Fetch available and enrolled students in parallel
//       const [available, enrolled] = await Promise.all([
//         fetchAvailableStudents(batchData.course_id),
//         fetchEnrolledStudents()
//       ]);

//       setAvailableStudents(available);
//       setEnrolledStudents(enrolled);

//       console.log('[useManageStudents] ✓ All data loaded successfully');
//     } catch (err: any) {
//       console.error('[useManageStudents] Error loading data:', err);
//       setError(err.message || 'Failed to load student data');
//     } finally {
//       setLoading(false);
//     }
//   }, [fetchBatchDetails, fetchAvailableStudents, fetchEnrolledStudents]);

//   // ============================================
//   // ENROLL STUDENTS
//   // ============================================
//   const enrollStudents = async (studentIds: string[]): Promise<void> => {
//     try {
//       console.log('[useManageStudents] Enrolling students:', studentIds.length);

//       if (!batch) throw new Error('Batch not loaded');

//       // Check capacity
//       const currentCount = enrolledStudents.length;
//       const availableCapacity = batch.capacity - currentCount;

//       if (studentIds.length > availableCapacity) {
//         throw new Error(`Cannot enroll ${studentIds.length} students. Only ${availableCapacity} spots available.`);
//       }

//       // Prepare enrollment records
//       const enrollments = studentIds.map(studentId => ({
//         batch_id: batchId,
//         student_id: studentId,
//         status: 'active' as const,
//         completion_percentage: 0,
//         enrolled_at: new Date().toISOString()
//       }));

//       // Insert enrollments
//       const { error: insertError } = await supabase
//         .from('batch_enrollments')
//         .insert(enrollments);

//       if (insertError) throw insertError;

//       console.log('[useManageStudents] ✓ Students enrolled successfully');

//       // Reload data
//       await loadData();
//     } catch (err: any) {
//       console.error('[useManageStudents] Error enrolling students:', err);
//       throw new Error(err.message || 'Failed to enroll students');
//     }
//   };

//   // ============================================
//   // UNENROLL STUDENT
//   // ============================================
//   const unenrollStudent = async (enrollmentId: string): Promise<void> => {
//     try {
//       console.log('[useManageStudents] Unenrolling student:', enrollmentId);

//       // Update enrollment status to withdrawn
//       const { error } = await supabase
//         .from('batch_enrollments')
//         .update({
//           status: 'withdrawn',
//           withdrawn_at: new Date().toISOString()
//         })
//         .eq('id', enrollmentId);

//       if (error) throw error;

//       console.log('[useManageStudents] ✓ Student unenrolled successfully');

//       // Reload data
//       await loadData();
//     } catch (err: any) {
//       console.error('[useManageStudents] Error unenrolling student:', err);
//       throw new Error(err.message || 'Failed to unenroll student');
//     }
//   };

//   // ============================================
//   // CALCULATE STATS
//   // ============================================
//   const getStats = useCallback((): EnrollmentStats => {
//     const currentEnrollments = enrolledStudents.length;
//     const remainingCapacity = batch ? batch.capacity - currentEnrollments : 0;
//     const capacityPercentage = batch ? (currentEnrollments / batch.capacity) * 100 : 0;

//     return {
//       currentEnrollments,
//       remainingCapacity,
//       capacityPercentage
//     };
//   }, [batch, enrolledStudents]);

//   // ============================================
//   // INITIAL LOAD
//   // ============================================
//   useEffect(() => {
//     if (batchId && user) {
//       loadData();
//     }
//   }, [batchId, user, loadData]);

//   // ============================================
//   // RETURN
//   // ============================================
//   return {
//     batch,
//     availableStudents,
//     enrolledStudents,
//     loading,
//     error,
//     stats: getStats(),
//     enrollStudents,
//     unenrollStudent,
//     refetch: loadData
//   };
// }
// hooks/useManageStudents.ts
import { useState, useEffect, useCallback } from 'react';
import { supabase } from '../lib/supabaseClient';
import { useAuth } from '../contexts/AuthContext';

// ============================================
// TYPES
// ============================================

export interface StudentForEnrollment {
  id: string;
  name: string;
  email: string;
  phone: string | null;
  avatar_url: string | null;
  enrollment_date: string;
  status: string;
  batch: string;
  user_id: string | null;
}

export interface EnrolledStudent {
  id: string;
  batch_id: string;
  student_id: string;
  status: string;
  completion_percentage: number;
  enrolled_at: string;
  completed_at: string | null;
  withdrawn_at: string | null;
  student: {
    id: string;
    name: string;
    email: string;
    avatar_url: string | null;
  };
}

export interface BatchForManagement {
  id: string;
  name: string;
  course_id: string;
  capacity: number;
  status: string;
  course: {
    id: string;
    title: string;
  };
}

export interface EnrollmentStats {
  currentEnrollments: number;
  remainingCapacity: number;
  capacityPercentage: number;
}

// ============================================
// CUSTOM HOOK
// ============================================

export function useManageStudents(batchId: string) {
  const { user } = useAuth();
  
  // State
  const [batch, setBatch] = useState<BatchForManagement | null>(null);
  const [availableStudents, setAvailableStudents] = useState<StudentForEnrollment[]>([]);
  const [enrolledStudents, setEnrolledStudents] = useState<EnrolledStudent[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // ============================================
  // FETCH BATCH DETAILS
  // ============================================
  const fetchBatchDetails = useCallback(async () => {
    try {
      console.log('[useManageStudents] Fetching batch details:', batchId);

      const { data, error } = await supabase
        .from('batches')
        .select(`
          id,
          name,
          course_id,
          capacity,
          status,
          course:courses!batches_course_id_fkey(id, title)
        `)
        .eq('id', batchId)
        .single();

      if (error) throw error;

      // Transform course from array to single object (many-to-one relationship)
      const batchData = {
        ...data,
        course: Array.isArray(data.course) ? data.course[0] : data.course
      } as BatchForManagement;

      console.log('[useManageStudents] ✓ Batch fetched:', batchData.name);
      return batchData;
    } catch (err: any) {
      console.error('[useManageStudents] Error fetching batch:', err);
      throw new Error('Failed to fetch batch details');
    }
  }, [batchId]);

  // ============================================
  // FETCH AVAILABLE STUDENTS (FIXED)
  // ============================================
  const fetchAvailableStudents = useCallback(async (courseId: string) => {
    try {
      console.log('[useManageStudents] Fetching available students for course:', courseId);

      // Step 1: Get ALL active students
      const { data: allStudents, error: studentsError } = await supabase
        .from('students')
        .select(`
          id,
          name,
          email,
          phone,
          avatar_url,
          enrollment_date,
          status,
          batch,
          user_id
        `)
        .eq('status', 'active')
        .order('name');

      if (studentsError) throw studentsError;

      console.log('[useManageStudents] Total active students:', allStudents?.length || 0);

      // Step 2: Get student IDs enrolled in THIS course
      const { data: courseEnrollments, error: enrollmentError } = await supabase
        .from('student_courses')
        .select('student_id')
        .eq('course_id', courseId)
        .eq('status', 'enrolled');

      if (enrollmentError) throw enrollmentError;

      console.log('[useManageStudents] Course enrollments:', courseEnrollments?.length || 0);

      const enrolledInCourseIds = new Set(courseEnrollments?.map(e => e.student_id) || []);

      // Step 3: Get student IDs already enrolled in THIS batch
      const { data: batchEnrollments, error: batchError } = await supabase
        .from('batch_enrollments')
        .select('student_id')
        .eq('batch_id', batchId);

      if (batchError) throw batchError;

      console.log('[useManageStudents] Batch enrollments:', batchEnrollments?.length || 0);

      const alreadyInBatchIds = new Set(batchEnrollments?.map(e => e.student_id) || []);

      // Step 4: Filter students who are:
      //   - Enrolled in the course (students.id in student_courses.student_id)
      //   - NOT already in this batch (students.id NOT in batch_enrollments.student_id)
      const availableStudents = (allStudents || []).filter(student => 
        enrolledInCourseIds.has(student.id) && !alreadyInBatchIds.has(student.id)
      );

      console.log('[useManageStudents] ✓ Available students:', availableStudents.length);
      console.log('[useManageStudents] Breakdown:');
      console.log('  - Active students:', allStudents?.length || 0);
      console.log('  - In course:', enrolledInCourseIds.size);
      console.log('  - Already in batch:', alreadyInBatchIds.size);
      console.log('  - Available to enroll:', availableStudents.length);

      return availableStudents as StudentForEnrollment[];
    } catch (err: any) {
      console.error('[useManageStudents] Error fetching available students:', err);
      throw new Error('Failed to fetch available students');
    }
  }, [batchId]);

  // ============================================
  // FETCH ENROLLED STUDENTS (FIXED)
  // ============================================
  const fetchEnrolledStudents = useCallback(async () => {
    try {
      console.log('[useManageStudents] Fetching enrolled students...');

      const { data, error } = await supabase
        .from('batch_enrollments')
        .select(`
          id,
          batch_id,
          student_id,
          status,
          completion_percentage,
          enrolled_at,
          completed_at,
          withdrawn_at,
          student:students!batch_enrollments_student_id_fkey(
            id,
            name,
            email,
            avatar_url
          )
        `)
        .eq('batch_id', batchId)
        .in('status', ['active', 'suspended'])
        .order('enrolled_at', { ascending: false });

      if (error) throw error;

      console.log('[useManageStudents] Batch enrollments fetched:', data?.length || 0);

      // Transform student from array to single object for each enrollment (many-to-one relationship)
      const enrolledStudents = (data || []).map(enrollment => ({
        ...enrollment,
        student: Array.isArray(enrollment.student) ? enrollment.student[0] : enrollment.student
      })) as EnrolledStudent[];

      console.log('[useManageStudents] ✓ Enrolled students:', enrolledStudents.length);
      return enrolledStudents;
    } catch (err: any) {
      console.error('[useManageStudents] Error fetching enrolled students:', err);
      throw new Error('Failed to fetch enrolled students');
    }
  }, [batchId]);

  // ============================================
  // LOAD ALL DATA
  // ============================================
  const loadData = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);

      console.log('[useManageStudents] === Starting data load ===');

      // Fetch batch details
      const batchData = await fetchBatchDetails();
      setBatch(batchData);

      // Fetch available and enrolled students in parallel
      const [available, enrolled] = await Promise.all([
        fetchAvailableStudents(batchData.course_id),
        fetchEnrolledStudents()
      ]);

      setAvailableStudents(available);
      setEnrolledStudents(enrolled);

      console.log('[useManageStudents] ✓ All data loaded successfully');
      console.log('[useManageStudents] Summary:');
      console.log('  - Batch:', batchData.name);
      console.log('  - Course:', batchData.course.title);
      console.log('  - Available to enroll:', available.length);
      console.log('  - Currently enrolled:', enrolled.length);
      console.log('  - Capacity:', `${enrolled.length}/${batchData.capacity}`);
    } catch (err: any) {
      console.error('[useManageStudents] Error loading data:', err);
      setError(err.message || 'Failed to load student data');
    } finally {
      setLoading(false);
    }
  }, [fetchBatchDetails, fetchAvailableStudents, fetchEnrolledStudents]);

  // ============================================
  // ENROLL STUDENTS
  // ============================================
  const enrollStudents = async (studentIds: string[]): Promise<void> => {
    try {
      console.log('[useManageStudents] Enrolling students:', studentIds.length);

      if (!batch) throw new Error('Batch not loaded');

      // Check capacity
      const currentCount = enrolledStudents.length;
      const availableCapacity = batch.capacity - currentCount;

      if (studentIds.length > availableCapacity) {
        throw new Error(`Cannot enroll ${studentIds.length} students. Only ${availableCapacity} spots available.`);
      }

      // Prepare enrollment records
      const enrollments = studentIds.map(studentId => ({
        batch_id: batchId,
        student_id: studentId, // Now references students.id directly!
        status: 'active' as const,
        completion_percentage: 0,
        enrolled_at: new Date().toISOString()
      }));

      console.log('[useManageStudents] Inserting enrollments:', enrollments);

      // Insert enrollments
      const { error: insertError } = await supabase
        .from('batch_enrollments')
        .insert(enrollments);

      if (insertError) throw insertError;

      console.log('[useManageStudents] ✓ Students enrolled successfully');

      // Reload data
      await loadData();
    } catch (err: any) {
      console.error('[useManageStudents] Error enrolling students:', err);
      throw new Error(err.message || 'Failed to enroll students');
    }
  };

  // ============================================
  // UNENROLL STUDENT
  // ============================================
  const unenrollStudent = async (enrollmentId: string): Promise<void> => {
    try {
      console.log('[useManageStudents] Unenrolling student:', enrollmentId);

      // Update enrollment status to withdrawn
      const { error } = await supabase
        .from('batch_enrollments')
        .update({
          status: 'withdrawn',
          withdrawn_at: new Date().toISOString()
        })
        .eq('id', enrollmentId);

      if (error) throw error;

      console.log('[useManageStudents] ✓ Student unenrolled successfully');

      // Reload data
      await loadData();
    } catch (err: any) {
      console.error('[useManageStudents] Error unenrolling student:', err);
      throw new Error(err.message || 'Failed to unenroll student');
    }
  };

  // ============================================
  // CALCULATE STATS
  // ============================================
  const getStats = useCallback((): EnrollmentStats => {
    const currentEnrollments = enrolledStudents.length;
    const remainingCapacity = batch ? batch.capacity - currentEnrollments : 0;
    const capacityPercentage = batch ? (currentEnrollments / batch.capacity) * 100 : 0;

    return {
      currentEnrollments,
      remainingCapacity,
      capacityPercentage
    };
  }, [batch, enrolledStudents]);

  // ============================================
  // INITIAL LOAD
  // ============================================
  useEffect(() => {
    if (batchId && user) {
      loadData();
    }
  }, [batchId, user, loadData]);

  // ============================================
  // RETURN
  // ============================================
  return {
    batch,
    availableStudents,
    enrolledStudents,
    loading,
    error,
    stats: getStats(),
    enrollStudents,
    unenrollStudent,
    refetch: loadData
  };
}
