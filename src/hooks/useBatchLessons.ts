
// import { useEffect, useState } from 'react';
// import { supabase } from '../lib/supabaseClient';
// import type {
//   BatchLesson,
//   LessonListItem,
//   LessonArchiveStats,
// } from '../types/batchLessons.types';
// import {
//   intervalToSeconds,
//   formatDuration,
//   formatLessonDate,
//   formatTotalDuration,
//   formatLatestUpload,
//   isInCurrentMonth,
//   getAudioDuration,
// } from '../utils/lessonHelpers';
// import { uploadLessonAudio } from '../utils/storageUpload';

// interface BatchInfo {
//   name: string;
//   course: string;
// }

// // Updated to match modal output
// interface LessonUploadFormData {
//   title: string;
//   description: string;
//   lesson_date: string;
//   file: File | null;
//   uploadType: 'immediate' | 'scheduled';
//   scheduled_publish_time: string | null;
//   is_published: boolean;
//   status: 'scheduled' | 'completed';
// }

// function transformLessonToListItem(lesson: BatchLesson): LessonListItem {
//   const durationInSeconds = intervalToSeconds(lesson.duration);
  
//   return {
//     id: lesson.id,
//     title: lesson.title,
//     date: formatLessonDate(lesson.lesson_date),
//     rawDate: lesson.lesson_date,
//     duration: formatDuration(durationInSeconds),
//     durationSeconds: durationInSeconds,
//     description: lesson.description || '',
//     module: 'Tajweed',
//     recordingUrl: lesson.recording_url,
//     thumbnailUrl: lesson.thumbnail_url,
//     type: lesson.lesson_type,
//     status: lesson.status,
//   };
// }

// export function useBatchLessons(batchId?: string) {
//   const [user, setUser] = useState<any>(null);
//   const [lessons, setLessons] = useState<LessonListItem[]>([]);
//   const [batchInfo, setBatchInfo] = useState<BatchInfo>({ name: '', course: '' });
//   const [stats, setStats] = useState<LessonArchiveStats>({
//     totalLessons: 0,
//     totalDuration: '0m',
//     thisMonthCount: 0,
//     latestUpload: '-',
//   });
//   const [loading, setLoading] = useState(false);
//   const [uploading, setUploading] = useState(false);
//   const [error, setError] = useState<string | null>(null);

//   // Get current user on mount
//   useEffect(() => {
//     supabase.auth.getSession().then(({ data: { session } }) => {
//       setUser(session?.user ?? null);
//     });

//     const {
//       data: { subscription },
//     } = supabase.auth.onAuthStateChange((_event, session) => {
//       setUser(session?.user ?? null);
//     });

//     return () => subscription.unsubscribe();
//   }, []);

//   const fetchStudentBatch = async () => {
//   if (!user) return null;

//   // Get student ID first
//   const { data: studentData, error: studentError } = await supabase
//     .from('students')
//     .select('id')
//     .eq('user_id', user.id)
//     .single();

//   if (studentError || !studentData) return null;

//   // Get batch_id from enrollments
//   const { data: enrollmentData, error: enrollmentError } = await supabase
//     .from('batch_enrollments')
//     .select('batch_id')
//     .eq('student_id', studentData.id)
//     .eq('status', 'active')
//     .single();

//   if (enrollmentError) return null;

//   return enrollmentData.batch_id;
// };


//   // Fetch batch info
//   const fetchBatchInfo = async () => {
//     if (!batchId) return;

//     const { data, error } = await supabase
//       .from('batches')
//       .select(`
//         id,
//         name,
//         courses:course_id(title)
//       `)
//       .eq('id', batchId)
//       .single();

//     if (!error && data) {
//       setBatchInfo({
//         name: data.name,
//         course: (data.courses as any)?.title || '',
//       });
//     }
//   };

//   // Fetch lessons - only show published lessons for students
//   const fetchLessons = async () => {
//   setLoading(true);
//   setError(null);

//   try {
//     let lookupBatchId = batchId;

//     // If no batchId prop is provided, this is a student
//     if (!lookupBatchId && user) {
//       lookupBatchId = await fetchStudentBatch();
//     }

//     if (!lookupBatchId) {
//       setLessons([]);
//       setLoading(false);
//       return;
//     }

//     // Fetch only published lessons for students
//     const { data, error } = await supabase
//       .from('batch_lessons')
//       .select('*')
//       .eq('batch_id', lookupBatchId)
//       .eq('is_published', true)         // restrict students
//       .order('lesson_date', { ascending: false })
//       .order('created_at', { ascending: false });

//     if (error) throw error;

//     const transformed = (data as BatchLesson[]).map(transformLessonToListItem);
//     setLessons(transformed);

//     // Stats
//     const totalSeconds = transformed.reduce(
//       (sum, lesson) => sum + lesson.durationSeconds,
//       0
//     );

//     const thisMonth = transformed.filter((l) =>
//       isInCurrentMonth(l.rawDate)
//     ).length;

//     const latest = transformed[0]?.rawDate || null;

//     setStats({
//       totalLessons: transformed.length,
//       totalDuration: formatTotalDuration(totalSeconds),
//       thisMonthCount: thisMonth,
//       latestUpload: formatLatestUpload(latest),
//     });
//   } catch (err: any) {
//     setError(err.message || 'Failed to load lessons');
//   } finally {
//     setLoading(false);
//   }
// };


//   // Upload new lesson with audio - UPDATED to handle scheduling
//   const uploadLesson = async (formData: LessonUploadFormData) => {
//     if (!batchId || !user) return { error: 'Missing batch ID or user' };
//     if (!formData.file) return { error: 'No audio file provided' };
//     if (!formData.lesson_date) return { error: 'Lesson date is required' };

//     setUploading(true);

//     try {
//       // Get audio duration
//       const audioDuration = await getAudioDuration(formData.file);

//       // Upload audio file to storage
//       const uploadResult = await uploadLessonAudio(formData.file, batchId);
//       if (uploadResult.error) {
//         throw new Error(uploadResult.error);
//       }

//       // Format duration as PostgreSQL interval
//       const hours = Math.floor(audioDuration / 3600);
//       const minutes = Math.floor((audioDuration % 3600) / 60);
//       const seconds = audioDuration % 60;
//       const durationInterval = `${String(hours).padStart(2, '0')}:${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;

//       // Prepare lesson data
//       const lessonData: any = {
//         batch_id: batchId,
//         title: formData.title,
//         description: formData.description || null,
//         lesson_date: formData.lesson_date, // ✅ Now using lesson_date
//         duration: durationInterval,
//         recording_url: uploadResult.url,
//         lesson_type: 'uploaded',
//         status: formData.status,
//         is_published: formData.is_published,
//         created_by: user.id,
//       };

//       // Add scheduled publish time if scheduled
//       if (formData.uploadType === 'scheduled' && formData.scheduled_publish_time) {
//         lessonData.scheduled_publish_time = formData.scheduled_publish_time;
//       }

//       // Create lesson record
//       const { data, error } = await supabase
//         .from('batch_lessons')
//         .insert(lessonData)
//         .select()
//         .single();

//       if (error) throw error;

//       // Refresh lessons list
//       await fetchLessons();

//       setUploading(false);
//       return { data, error: null };
//     } catch (err: any) {
//       setUploading(false);
//       return { error: err.message || 'Failed to upload lesson' };
//     }
//   };

//   // Delete lesson
//   const deleteLesson = async (lessonId: string) => {
//     try {
//       const { error } = await supabase
//         .from('batch_lessons')
//         .delete()
//         .eq('id', lessonId);

//       if (error) throw error;

//       await fetchLessons();
//       return { error: null };
//     } catch (err: any) {
//       return { error: err.message || 'Failed to delete lesson' };
//     }
//   };

//   // Fetch data when batchId changes
//   useEffect(() => {
//     if (batchId) {
//       fetchBatchInfo();
//       fetchLessons();
//     }
//   }, [batchId]);

//   return {
//     lessons,
//     batchInfo,
//     stats,
//     loading,
//     uploading,
//     error,
//     refetch: fetchLessons,
//     uploadLesson,
//     deleteLesson,
//   };
// }

import { useEffect, useState } from 'react';
import { supabase } from '../lib/supabaseClient';
import type {
  BatchLesson,
  LessonListItem,
  LessonArchiveStats,
} from '../types/batchLessons.types';
import {
  intervalToSeconds,
  formatDuration,
  formatLessonDate,
  formatTotalDuration,
  formatLatestUpload,
  isInCurrentMonth,
  getAudioDuration,
} from '../utils/lessonHelpers';
import { uploadLessonAudio } from '../utils/storageUpload';

interface BatchInfo {
  name: string;
  course: string;
}

interface LessonUploadFormData {
  title: string;
  description: string;
  lesson_date: string;
  file: File | null;
  uploadType: 'immediate' | 'scheduled';
  scheduled_publish_time: string | null;
  is_published: boolean;
  status: 'scheduled' | 'completed';
}

function transformLessonToListItem(lesson: BatchLesson): LessonListItem {
  const durationInSeconds = intervalToSeconds(lesson.duration);
  
  return {
    id: lesson.id,
    title: lesson.title,
    date: formatLessonDate(lesson.lesson_date),
    rawDate: lesson.lesson_date,
    duration: formatDuration(durationInSeconds),
    durationSeconds: durationInSeconds,
    description: lesson.description || '',
    module: 'Tajweed',
    recordingUrl: lesson.recording_url,
    thumbnailUrl: lesson.thumbnail_url,
    type: lesson.lesson_type,
    status: lesson.status,
  };
}

// 🔹 HELPER: Get student profile ID from auth user ID
async function fetchStudentProfileId(authUserId: string): Promise<string | null> {
  console.log('[useBatchLessons] Looking up student profile for auth user:', authUserId);
  
  const { data, error } = await supabase
    .from('students')
    .select('id')
    .eq('user_id', authUserId)
    .single();

  if (error) {
    console.error('[useBatchLessons] Error fetching student profile:', error);
    return null;
  }

  if (!data) {
    console.error('[useBatchLessons] No student profile found');
    return null;
  }

  console.log('[useBatchLessons] ✓ Found student profile ID:', data.id);
  return data.id;
}

// 🔹 HELPER: Get batch ID from student's enrollment
async function fetchStudentBatch(studentProfileId: string): Promise<string | null> {
  console.log('[useBatchLessons] Fetching batch for student ID:', studentProfileId);

  const { data, error } = await supabase
    .from('batch_enrollments')
    .select('batch_id')
    .eq('student_id', studentProfileId)
    .eq('status', 'active')
    .single();

  if (error) {
    console.error('[useBatchLessons] Error fetching student batch:', error);
    return null;
  }

  console.log('[useBatchLessons] ✓ Student enrolled in batch:', data.batch_id);
  return data.batch_id;
}

// 🔹 HELPER: Get user role from profile
async function fetchUserRole(userId: string): Promise<string | null> {
  const { data, error } = await supabase
    .from('user_profiles')
    .select('role')
    .eq('id', userId)
    .single();

  if (error) {
    console.error('[useBatchLessons] Error fetching user role:', error);
    return null;
  }

  return data.role;
}

export function useBatchLessons(batchId?: string) {
  const [user, setUser] = useState<any>(null);
  const [userRole, setUserRole] = useState<string | null>(null);
  const [lessons, setLessons] = useState<LessonListItem[]>([]);
  const [batchInfo, setBatchInfo] = useState<BatchInfo>({ name: '', course: '' });
  const [stats, setStats] = useState<LessonArchiveStats>({
    totalLessons: 0,
    totalDuration: '0m',
    thisMonthCount: 0,
    latestUpload: '-',
  });
  const [loading, setLoading] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [isInitialized, setIsInitialized] = useState(false);

  // 🔹 Get current user and role on mount
  useEffect(() => {
    const initUser = async () => {
      console.log('[useBatchLessons] Initializing user...');
      const { data: { session } } = await supabase.auth.getSession();
      const currentUser = session?.user ?? null;
      setUser(currentUser);

      if (currentUser) {
        const role = await fetchUserRole(currentUser.id);
        setUserRole(role);
        console.log('[useBatchLessons] ✓ User role set:', role);
      }
      
      setIsInitialized(true);
      console.log('[useBatchLessons] ✓ Initialization complete');
    };

    initUser();

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange(async (_event, session) => {
      const currentUser = session?.user ?? null;
      setUser(currentUser);

      if (currentUser) {
        const role = await fetchUserRole(currentUser.id);
        setUserRole(role);
        console.log('[useBatchLessons] ✓ User role updated:', role);
      }
    });

    return () => subscription.unsubscribe();
  }, []);

  // 🔹 Fetch batch info
  const fetchBatchInfo = async (targetBatchId: string) => {
    const { data, error } = await supabase
      .from('batches')
      .select(`
        id,
        name,
        courses:course_id(title)
      `)
      .eq('id', targetBatchId)
      .single();

    if (!error && data) {
      setBatchInfo({
        name: data.name,
        course: (data.courses as any)?.title || '',
      });
    }
  };

  // 🔹 MAIN: Fetch lessons with role-based filtering
  const fetchLessons = async () => {
    setLoading(true);
    setError(null);

    try {
      console.log('[useBatchLessons] ===== FETCHING LESSONS =====');
      console.log('[useBatchLessons] Batch ID prop:', batchId);
      console.log('[useBatchLessons] User ID:', user?.id);
      console.log('[useBatchLessons] User Role:', userRole);

      let lookupBatchId = batchId;

      // 🔹 If no batchId provided, user is a student - get their batch
      if (!lookupBatchId && user && userRole === 'student') {
        console.log('[useBatchLessons] 🎓 Student detected, fetching enrolled batch...');
        
        const studentProfileId = await fetchStudentProfileId(user.id);
        if (!studentProfileId) {
          setError('Student profile not found');
          setLessons([]);
          setLoading(false);
          return;
        }

        lookupBatchId = await fetchStudentBatch(studentProfileId);
        
        if (!lookupBatchId) {
          console.log('[useBatchLessons] ⚠️ Student not enrolled in any batch');
          setLessons([]);
          setLoading(false);
          return;
        }

        console.log('[useBatchLessons] ✓ Using batch ID from enrollment:', lookupBatchId);
      }

      if (!lookupBatchId) {
        console.log('[useBatchLessons] ⚠️ No batch ID available');
        setLessons([]);
        setLoading(false);
        return;
      }

      // Fetch batch info
      await fetchBatchInfo(lookupBatchId);

      // 🔹 Build query based on role
      let query = supabase
        .from('batch_lessons')
        .select('*')
        .eq('batch_id', lookupBatchId);

      console.log('[useBatchLessons] Base query for batch_id:', lookupBatchId);

      // 🔹 DEBUG: Let's see what's actually in the database first
      const { data: allLessonsDebug } = await supabase
        .from('batch_lessons')
        .select('id, title, status, is_published')
        .eq('batch_id', lookupBatchId);
      
      console.log('[useBatchLessons]   DEBUG - All lessons in batch:');
      allLessonsDebug?.forEach((lesson, idx) => {
        console.log(`[useBatchLessons]   ${idx + 1}. ${lesson.title}: status=${lesson.status}, is_published=${lesson.is_published}`);
      });

      // 🔹 CRITICAL FIX: Students only see COMPLETED and PUBLISHED lessons
      if (userRole === 'student') {
        console.log('[useBatchLessons]   Applying student filters:');
        console.log('[useBatchLessons]    - status = completed');
        console.log('[useBatchLessons]    - is_published = true');
        query = query
          .eq('status', 'completed')
          .eq('is_published', true);
      } else {
        console.log('[useBatchLessons] 👨‍🏫 Admin/Teacher: showing all lessons (role:', userRole, ')');
      }

      query = query
        .order('lesson_date', { ascending: false })
        .order('created_at', { ascending: false });

      const { data, error: fetchError } = await query;

      console.log('[useBatchLessons] Raw query result:');
      console.log('[useBatchLessons]   - Data length:', data?.length);
      console.log('[useBatchLessons]   - Error:', fetchError);
      if (data && data.length > 0) {
        console.log('[useBatchLessons]   - First lesson:', {
          id: data[0].id,
          title: data[0].title,
          status: data[0].status,
          is_published: data[0].is_published,
        });
      }

      if (fetchError) throw fetchError;

      console.log('[useBatchLessons] ✓ Fetched lessons:', data?.length);

      const transformed = (data as BatchLesson[]).map(transformLessonToListItem);
      setLessons(transformed);

      // Calculate stats
      const totalSeconds = transformed.reduce(
        (sum, lesson) => sum + lesson.durationSeconds,
        0
      );

      const thisMonth = transformed.filter((l) =>
        isInCurrentMonth(l.rawDate)
      ).length;

      const latest = transformed[0]?.rawDate || null;

      setStats({
        totalLessons: transformed.length,
        totalDuration: formatTotalDuration(totalSeconds),
        thisMonthCount: thisMonth,
        latestUpload: formatLatestUpload(latest),
      });

      console.log('[useBatchLessons] ===== FETCH COMPLETE =====');
    } catch (err: any) {
      console.error('[useBatchLessons] ❌ Error fetching lessons:', err);
      setError(err.message || 'Failed to load lessons');
    } finally {
      setLoading(false);
    }
  };

  // 🔹 Upload new lesson
  const uploadLesson = async (formData: LessonUploadFormData) => {
    if (!batchId || !user) return { error: 'Missing batch ID or user' };
    if (!formData.file) return { error: 'No audio file provided' };
    if (!formData.lesson_date) return { error: 'Lesson date is required' };

    setUploading(true);

    try {
      const audioDuration = await getAudioDuration(formData.file);
      const uploadResult = await uploadLessonAudio(formData.file, batchId);
      
      if (uploadResult.error) {
        throw new Error(uploadResult.error);
      }

      const hours = Math.floor(audioDuration / 3600);
      const minutes = Math.floor((audioDuration % 3600) / 60);
      const seconds = audioDuration % 60;
      const durationInterval = `${String(hours).padStart(2, '0')}:${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;

      const lessonData: any = {
        batch_id: batchId,
        title: formData.title,
        description: formData.description || null,
        lesson_date: formData.lesson_date,
        duration: durationInterval,
        recording_url: uploadResult.url,
        lesson_type: 'uploaded',
        status: formData.status,
        is_published: formData.is_published,
        created_by: user.id,
      };

      if (formData.uploadType === 'scheduled' && formData.scheduled_publish_time) {
        lessonData.scheduled_publish_time = formData.scheduled_publish_time;
      }

      const { data, error } = await supabase
        .from('batch_lessons')
        .insert(lessonData)
        .select()
        .single();

      if (error) throw error;

      await fetchLessons();

      setUploading(false);
      return { data, error: null };
    } catch (err: any) {
      setUploading(false);
      return { error: err.message || 'Failed to upload lesson' };
    }
  };

  // 🔹 Delete lesson
  const deleteLesson = async (lessonId: string) => {
    try {
      const { error } = await supabase
        .from('batch_lessons')
        .delete()
        .eq('id', lessonId);

      if (error) throw error;

      await fetchLessons();
      return { error: null };
    } catch (err: any) {
      return { error: err.message || 'Failed to delete lesson' };
    }
  };

  // 🔹 Fetch data when dependencies change
  useEffect(() => {
    // Wait for initialization to complete
    if (!isInitialized) {
      console.log('[useBatchLessons] ⏳ Waiting for initialization...');
      return;
    }

    if (!user) {
      console.log('[useBatchLessons] ⚠️ No user, skipping fetch');
      return;
    }

    if (!userRole) {
      console.log('[useBatchLessons] ⚠️ No role yet, skipping fetch');
      return;
    }

    console.log('[useBatchLessons] ✓ Ready to fetch - User:', user.id, 'Role:', userRole, 'BatchId:', batchId);

    if (batchId || userRole === 'student') {
      fetchLessons();
    }
  }, [batchId, user, userRole, isInitialized]);

  return {
    lessons,
    batchInfo,
    stats,
    loading,
    uploading,
    error,
    refetch: fetchLessons,
    uploadLesson,
    deleteLesson,
  };
}