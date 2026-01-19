// import { useState } from 'react';
// import { supabase } from '../lib/supabaseClient';
// import { Course, CourseFormData, CourseFilters } from '../types/course';
// import toast from 'react-hot-toast';

// export function useCourse() {
//   const [courses, setCourses] = useState<Course[]>([]);
//   const [loading, setLoading] = useState(false);
//   const [error, setError] = useState<string | null>(null);

//   // Fetch all courses with optional filters
//   const fetchCourses = async (filters?: CourseFilters) => {
//     try {
//       setLoading(true);
//       setError(null);

//       let query = supabase
//         .from('courses')
//         .select(`
//           *,
//           user_profiles:instructor_id (
//             name
//           )
//         `)
//         .order('created_at', { ascending: false });

//       // Apply filters
//       if (filters?.category) {
//         query = query.eq('category', filters.category);
//       }
//       if (filters?.level) {
//         query = query.eq('level', filters.level);
//       }
//       if (filters?.status) {
//         query = query.eq('status', filters.status);
//       }
//       if (filters?.search) {
//         query = query.ilike('title', `%${filters.search}%`);
//       }

//       const { data, error: fetchError } = await query;

//       if (fetchError) throw fetchError;

//       // Map instructor name from user_profiles
//       const coursesWithInstructor = data.map((course: any) => ({
//         ...course,
//         instructor_name: course.user_profiles?.name || 'Unknown Instructor',
//       }));

//       setCourses(coursesWithInstructor);
//     } catch (err: any) {
//       setError(err.message);
//       toast.error('Failed to fetch courses');
//     } finally {
//       setLoading(false);
//     }
//   };

//   // Fetch single course by ID
//   const fetchCourseById = async (id: string): Promise<Course | null> => {
//     try {
//       setLoading(true);
//       const { data, error } = await supabase
//         .from('courses')
//         .select(`
//           *,
//           user_profiles:instructor_id (
//             name
//           )
//         `)
//         .eq('id', id)
//         .single();

//       if (error) throw error;

//       return {
//         ...data,
//         instructor_name: data.user_profiles?.name || 'Unknown Instructor',
//       };
//     } catch (err: any) {
//       setError(err.message);
//       toast.error('Failed to fetch course details');
//       return null;
//     } finally {
//       setLoading(false);
//     }
//   };

//   // Create new course
//   const createCourse = async (courseData: CourseFormData): Promise<boolean> => {
//     try {
//       setLoading(true);
//       setError(null);

//       const { data: user } = await supabase.auth.getUser();
//       if (!user.user) throw new Error('Not authenticated');

//       const { error: insertError } = await supabase.from('courses').insert([
//         {
//           ...courseData,
//           instructor_id: user.user.id,
//           enrolled_students: 0,
//         },
//       ]);

//       if (insertError) throw insertError;

//       toast.success('Course created successfully');
//       await fetchCourses();
//       return true;
//     } catch (err: any) {
//       setError(err.message);
//       toast.error(err.message || 'Failed to create course');
//       return false;
//     } finally {
//       setLoading(false);
//     }
//   };

//   // Update existing course
//   const updateCourse = async (
//     id: string,
//     courseData: Partial<CourseFormData>
//   ): Promise<boolean> => {
//     try {
//       setLoading(true);
//       setError(null);

//       const { error: updateError } = await supabase
//         .from('courses')
//         .update({
//           ...courseData,
//           updated_at: new Date().toISOString(),
//         })
//         .eq('id', id);

//       if (updateError) throw updateError;

//       toast.success('Course updated successfully');
//       await fetchCourses();
//       return true;
//     } catch (err: any) {
//       setError(err.message);
//       toast.error(err.message || 'Failed to update course');
//       return false;
//     } finally {
//       setLoading(false);
//     }
//   };

//   // Delete course
//   const deleteCourse = async (id: string): Promise<boolean> => {
//     try {
//       setLoading(true);
//       setError(null);

//       const { error: deleteError } = await supabase
//         .from('courses')
//         .delete()
//         .eq('id', id);

//       if (deleteError) throw deleteError;

//       toast.success('Course deleted successfully');
//       await fetchCourses();
//       return true;
//     } catch (err: any) {
//       setError(err.message);
//       toast.error(err.message || 'Failed to delete course');
//       return false;
//     } finally {
//       setLoading(false);
//     }
//   };

//   // Enroll student in course
//   const enrollStudent = async (courseId: string, studentId: string): Promise<boolean> => {
//     try {
//       setLoading(true);
//       const { error } = await supabase.from('course_enrollments').insert([
//         {
//           course_id: courseId,
//           student_id: studentId,
//           enrolled_at: new Date().toISOString(),
//           status: 'active',
//         },
//       ]);

//       if (error) throw error;

//       // Update enrolled_students count
//       const { data: course } = await supabase
//         .from('courses')
//         .select('enrolled_students')
//         .eq('id', courseId)
//         .single();

//       await supabase
//         .from('courses')
//         .update({ enrolled_students: (course?.enrolled_students || 0) + 1 })
//         .eq('id', courseId);

//       toast.success('Successfully enrolled in course');
//       return true;
//     } catch (err: any) {
//       toast.error(err.message || 'Failed to enroll in course');
//       return false;
//     } finally {
//       setLoading(false);
//     }
//   };

//   return {
//     courses,
//     loading,
//     error,
//     fetchCourses,
//     fetchCourseById,
//     createCourse,
//     updateCourse,
//     deleteCourse,
//     enrollStudent,
//   };
// }
import { useState } from 'react';
import { supabase } from '../lib/supabaseClient';
import { Course, CourseFormData, CourseFilters } from '../types/course';
import toast from 'react-hot-toast';

export function useCourse() {
  const [courses, setCourses] = useState<Course[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Helper function to get current user and their role
  const getCurrentUserProfile = async () => {
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) return null;

    const { data: profile } = await supabase
      .from('user_profiles')
      .select('id, role')
      .eq('id', user.id)
      .single();

    return profile;
  };

  // Helper function to get student ID from user_id
  const getStudentId = async (userId: string): Promise<string | null> => {
    const { data } = await supabase
      .from('students')
      .select('id')
      .eq('user_id', userId)
      .single();

    return data?.id || null;
  };

  // Fetch all courses with optional filters (role-based)
  const fetchCourses = async (filters?: CourseFilters) => {
    try {
      setLoading(true);
      setError(null);

      const profile = await getCurrentUserProfile();
      if (!profile) {
        throw new Error('User not authenticated');
      }

      let query = supabase
        .from('courses')
        .select(`
          *,
          user_profiles:instructor_id (
            name
          )
        `)
        .order('created_at', { ascending: false });

      // Apply filters
      if (filters?.category) {
        query = query.eq('category', filters.category);
      }
      if (filters?.level) {
        query = query.eq('level', filters.level);
      }
      if (filters?.status) {
        query = query.eq('status', filters.status);
      }
      if (filters?.search) {
        query = query.ilike('title', `%${filters.search}%`);
      }

      // Role-based filtering: Students see only their enrolled courses
      if (profile.role === 'student') {
        const studentId = await getStudentId(profile.id);
        
        if (!studentId) {
          setCourses([]);
          return;
        }

        // Get enrolled course IDs for this student
        const { data: enrollments } = await supabase
          .from('student_courses')
          .select('course_id')
          .eq('student_id', studentId)
          .in('status', ['enrolled', 'completed']);

        const enrolledCourseIds = enrollments?.map(e => e.course_id) || [];

        if (enrolledCourseIds.length === 0) {
          setCourses([]);
          return;
        }

        // Filter courses to only enrolled ones
        query = query.in('id', enrolledCourseIds);
      }

      const { data, error: fetchError } = await query;

      if (fetchError) throw fetchError;

      // Map instructor name from user_profiles
      const coursesWithInstructor = data.map((course: any) => ({
        ...course,
        instructor_name: course.user_profiles?.name || 'Unknown Instructor',
      }));

      setCourses(coursesWithInstructor);
    } catch (err: any) {
      setError(err.message);
      toast.error('Failed to fetch courses');
    } finally {
      setLoading(false);
    }
  };

  // Fetch single course by ID (with role-based access)
  const fetchCourseById = async (id: string): Promise<Course | null> => {
    try {
      setLoading(true);

      const profile = await getCurrentUserProfile();
      if (!profile) {
        throw new Error('User not authenticated');
      }

      // If student, verify they're enrolled in this course
      if (profile.role === 'student') {
        const studentId = await getStudentId(profile.id);
        
        if (!studentId) {
          toast.error('Student profile not found');
          return null;
        }

        const { data: enrollment } = await supabase
          .from('student_courses')
          .select('id')
          .eq('student_id', studentId)
          .eq('course_id', id)
          .in('status', ['enrolled', 'completed'])
          .single();

        if (!enrollment) {
          toast.error('You are not enrolled in this course');
          return null;
        }
      }

      const { data, error } = await supabase
        .from('courses')
        .select(`
          *,
          user_profiles:instructor_id (
            name
          )
        `)
        .eq('id', id)
        .single();

      if (error) throw error;

      return {
        ...data,
        instructor_name: data.user_profiles?.name || 'Unknown Instructor',
      };
    } catch (err: any) {
      setError(err.message);
      toast.error('Failed to fetch course details');
      return null;
    } finally {
      setLoading(false);
    }
  };

  // Create new course (admin/teacher only)
  const createCourse = async (courseData: CourseFormData): Promise<boolean> => {
    try {
      setLoading(true);
      setError(null);

      const profile = await getCurrentUserProfile();
      if (!profile) {
        throw new Error('Not authenticated');
      }

      // Check if user is admin or teacher
      if (profile.role === 'student') {
        toast.error('Students cannot create courses');
        return false;
      }

      const { error: insertError } = await supabase.from('courses').insert([
        {
          ...courseData,
          instructor_id: profile.id,
          enrolled_students: 0,
        },
      ]);

      if (insertError) throw insertError;

      toast.success('Course created successfully');
      await fetchCourses();
      return true;
    } catch (err: any) {
      setError(err.message);
      toast.error(err.message || 'Failed to create course');
      return false;
    } finally {
      setLoading(false);
    }
  };

  // Update existing course (admin/teacher only)
  const updateCourse = async (
    id: string,
    courseData: Partial<CourseFormData>
  ): Promise<boolean> => {
    try {
      setLoading(true);
      setError(null);

      const profile = await getCurrentUserProfile();
      if (!profile) {
        throw new Error('Not authenticated');
      }

      // Check if user is admin or teacher
      if (profile.role === 'student') {
        toast.error('Students cannot update courses');
        return false;
      }

      const { error: updateError } = await supabase
        .from('courses')
        .update({
          ...courseData,
          updated_at: new Date().toISOString(),
        })
        .eq('id', id);

      if (updateError) throw updateError;

      toast.success('Course updated successfully');
      await fetchCourses();
      return true;
    } catch (err: any) {
      setError(err.message);
      toast.error(err.message || 'Failed to update course');
      return false;
    } finally {
      setLoading(false);
    }
  };

  // Delete course (admin/teacher only)
  const deleteCourse = async (id: string): Promise<boolean> => {
    try {
      setLoading(true);
      setError(null);

      const profile = await getCurrentUserProfile();
      if (!profile) {
        throw new Error('Not authenticated');
      }

      // Check if user is admin or teacher
      if (profile.role === 'student') {
        toast.error('Students cannot delete courses');
        return false;
      }

      const { error: deleteError } = await supabase
        .from('courses')
        .delete()
        .eq('id', id);

      if (deleteError) throw deleteError;

      toast.success('Course deleted successfully');
      await fetchCourses();
      return true;
    } catch (err: any) {
      setError(err.message);
      toast.error(err.message || 'Failed to delete course');
      return false;
    } finally {
      setLoading(false);
    }
  };

  // Enroll student in course (used by admin/teacher to enroll students)
  const enrollStudent = async (courseId: string, studentId: string): Promise<boolean> => {
    try {
      setLoading(true);

      // Check if already enrolled
      const { data: existingEnrollment } = await supabase
        .from('student_courses')
        .select('id')
        .eq('student_id', studentId)
        .eq('course_id', courseId)
        .single();

      if (existingEnrollment) {
        toast.error('Student is already enrolled in this course');
        return false;
      }

      // Insert into student_courses
      const { error: enrollError } = await supabase
        .from('student_courses')
        .insert([
          {
            course_id: courseId,
            student_id: studentId,
            enrolled_at: new Date().toISOString(),
            status: 'enrolled',
            completion_rate: 0,
          },
        ]);

      if (enrollError) throw enrollError;

      // Also create course_enrollments record
      const { error: courseEnrollmentError } = await supabase
        .from('course_enrollments')
        .insert([
          {
            course_id: courseId,
            student_id: studentId,
            enrolled_at: new Date().toISOString(),
            status: 'active',
            progress_percentage: 0,
          },
        ]);

      if (courseEnrollmentError) throw courseEnrollmentError;

      toast.success('Successfully enrolled in course');
      await fetchCourses();
      return true;
    } catch (err: any) {
      toast.error(err.message || 'Failed to enroll in course');
      return false;
    } finally {
      setLoading(false);
    }
  };

  // Get student's enrolled courses with progress
  const getStudentEnrolledCourses = async () => {
    try {
      setLoading(true);

      const profile = await getCurrentUserProfile();
      if (!profile || profile.role !== 'student') {
        return [];
      }

      const studentId = await getStudentId(profile.id);
      if (!studentId) return [];

      const { data, error } = await supabase
        .from('student_courses')
        .select(`
          *,
          courses:course_id (
            *,
            user_profiles:instructor_id (
              name
            )
          )
        `)
        .eq('student_id', studentId)
        .in('status', ['enrolled', 'completed']);

      if (error) throw error;

      return data.map((enrollment: any) => ({
        ...enrollment.courses,
        instructor_name: enrollment.courses.user_profiles?.name || 'Unknown Instructor',
        enrollment_status: enrollment.status,
        completion_rate: enrollment.completion_rate,
        grade: enrollment.grade,
      }));
    } catch (err: any) {
      toast.error('Failed to fetch enrolled courses');
      return [];
    } finally {
      setLoading(false);
    }
  };

  return {
    courses,
    loading,
    error,
    fetchCourses,
    fetchCourseById,
    createCourse,
    updateCourse,
    deleteCourse,
    enrollStudent,
    getStudentEnrolledCourses,
  };
}
