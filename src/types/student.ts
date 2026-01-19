// types/student.ts

export type StudentStatus = 'active' | 'inactive' | 'suspended' | 'graduated';
export type CourseStatus = 'enrolled' | 'completed' | 'dropped';
export type AttendanceStatus = 'present' | 'absent' | 'late' | 'excused';
export type Gender = 'male' | 'female' | 'other';

export interface Student {
  id: string;
  user_id?: string;
  name: string;
  email: string;
  phone?: string;
  enrollment_date: string;
  batch: string;
  status: StudentStatus;
  avatar_url?: string;
  date_of_birth?: string;
  gender?: Gender;
  address?: string;
  emergency_contact?: string;
  emergency_phone?: string;
  notes?: string;
  created_at: string;
  updated_at: string;
  created_by?: string;
  updated_by?: string;
}

export interface StudentCourse {
  id: string;
  student_id: string;
  course_id: string;
  enrolled_at: string;
  completion_rate: number;
  grade?: string;
  status: CourseStatus;
  created_at: string;
  updated_at: string;
}

export interface Course {
  id: string;
  title: string;
  description: string;
  category: string;
  level: string;
  duration_weeks: number;
  price: number;
  instructor_id: string;
  thumbnail_url?: string;
  status: string;
  enrolled_students: number;
  max_students: number;
  start_date?: string;
  end_date?: string;
  created_at: string;
  updated_at: string;
}

export interface StudentCourseWithDetails extends StudentCourse {
  course?: Course;
}

export interface StudentAttendance {
  id: string;
  student_id: string;
  date: string;
  status: AttendanceStatus;
  notes?: string;
  marked_by?: string;
  created_at: string;
}

export interface StudentStatistics {
  id: string;
  name: string;
  email: string;
  batch: string;
  status: StudentStatus;
  enrollment_date: string;
  total_courses: number;
  avg_completion_rate: number;
  attendance_rate: number;
  last_attendance_date?: string;
  user_id?: string;
}

export interface StudentFormData {
  name: string;
  email: string;
  phone?: string;
  enrollment_date: string;
  batch: string;
  status: StudentStatus;
  date_of_birth?: string;
  gender?: Gender;
  address?: string;
  emergency_contact?: string;
  emergency_phone?: string;
  notes?: string;
  course_ids?: string[]; // Added for course selection
}

export interface StudentFilters {
  search?: string;
  batch?: string;
  status?: StudentStatus;
  enrollmentDateFrom?: string;
  enrollmentDateTo?: string;
}
