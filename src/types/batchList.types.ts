// // ============================================
// // BATCH LIST TYPES
// // ============================================

// export interface Batch {
//   id: string;
//   name: string;
//   course_id: string;
//   teacher_id: string;
//   schedule_days: string[];
//   start_time: string; // HH:MM:SS format
//   end_time: string;
//   start_date: string; // YYYY-MM-DD
//   end_date: string;
//   capacity: number;
//   status: BatchStatus;
//   created_by: string;
//   created_at: string;
//   updated_at: string;
// }

// export type BatchStatus = 'draft' | 'upcoming' | 'active' | 'completed' | 'archived';

// export interface BatchEnrollment {
//   id: string;
//   batch_id: string;
//   student_id: string;
//   status: EnrollmentStatus;
//   completion_percentage: number;
//   enrolled_at: string;
//   completed_at: string | null;
//   withdrawn_at: string | null;
//   created_at: string;
//   updated_at: string;
// }

// export type EnrollmentStatus = 'active' | 'completed' | 'withdrawn' | 'suspended';

// export interface BatchLesson {
//   id: string;
//   batch_id: string;
//   title: string;
//   description: string | null;
//   lesson_number: number;
//   lesson_type: LessonType;
//   lesson_date: string;
//   start_time: string | null;
//   end_time: string | null;
//   duration: string | null; // PostgreSQL interval as string
//   recording_url: string | null;
//   thumbnail_url: string | null;
//   meeting_link: string | null;
//   meeting_id: string | null;
//   meeting_password: string | null;
//   status: LessonStatus;
//   created_by: string;
//   created_at: string;
//   updated_at: string;
// }

// export type LessonType = 'live' | 'uploaded' | 'hybrid';
// export type LessonStatus = 'scheduled' | 'ongoing' | 'completed' | 'cancelled';

// export interface BatchAttendance {
//   id: string;
//   batch_id: string;
//   student_id: string;
//   lesson_id: string | null;
//   session_date: string;
//   status: AttendanceStatus;
//   check_in_time: string | null;
//   check_out_time: string | null;
//   notes: string | null;
//   marked_by: string;
//   marked_at: string;
//   created_at: string;
//   updated_at: string;
// }

// export type AttendanceStatus = 'present' | 'absent' | 'late' | 'excused';

// export interface BatchStats {
//   batch_id: string;
//   total_students: number;
//   active_students: number;
//   total_lessons: number;
//   completed_lessons: number;
//   average_attendance: number;
//   latest_lesson_id: string | null;
//   latest_lesson_title: string | null;
//   latest_lesson_date: string | null;
//   latest_lesson_duration: string | null;
//   progress_percentage: number;
//   next_class_date: string | null;
//   next_class_time: string | null;
//   updated_at: string;
// }

// // ============================================
// // EXTENDED TYPES WITH RELATIONS
// // ============================================

// export interface BatchWithDetails extends Batch {
//   course?: {
//     id: string;
//     title: string;
//     category: string;
//     description:string;
//   };
//   teacher?: {
//     id: string;
//     name: string;
//     email: string;
//     avatar_url: string | null;
//   };
//   stats?: BatchStats;
// }

// export interface BatchListItem {
//   id: string;
//   name: string;
//   course: string;
//   schedule: string;
//   startDate: string;
//   endDate: string;
//   students: number;
//   capacity: number;
//   teacher: string;
//   status: BatchStatus;
//   attendance: number;
//   nextClass: string;
//   progress: number;
//   latestLesson: {
//     title: string;
//     date: string;
//     duration: string;
//   } | null;
// }

// export interface DashboardStats {
//   totalBatches: number;
//   activeBatches: number;
//   totalStudents: number;
//   avgAttendance: number;
// }

// // ============================================
// // FORM TYPES
// // ============================================

// export interface BatchFormData {
//   name: string;
//   course_id: string;
//   teacher_id: string;
//   schedule_days: string[];
//   start_time: string;
//   end_time: string;
//   start_date: string;
//   end_date: string;
//   capacity: number;
//   status: BatchStatus;
// }

// export interface BatchFilters {
//   status?: BatchStatus[];
//   teacher_id?: string;
//   course_id?: string;
//   search?: string;
// }

// // ============================================
// // API RESPONSE TYPES
// // ============================================

// export interface BatchesResponse {
//   batches: BatchWithDetails[];
//   stats: DashboardStats;
// }

// export interface CreateBatchResponse {
//   batch: Batch;
//   stats: BatchStats;
// }

// export interface UpdateBatchResponse {
//   batch: Batch;
// }

// export interface DeleteBatchResponse {
//   success: boolean;
//   message: string;
// }

// // ============================================
// // UTILITY TYPES
// // ============================================

// export interface TimeSlot {
//   start: string;
//   end: string;
// }

// export interface ScheduleDisplay {
//   days: string;
//   time: string;
// }

// // Helper function types
// export type FormatSchedule = (days: string[], startTime: string, endTime: string) => string;
// export type FormatNextClass = (stats: BatchStats, batch: Batch) => string;
// export type CalculateProgress = (startDate: string, endDate: string) => number;
// export type FormatDuration = (duration: string | null) => string;

// types/batchList.types.ts (No changes needed - use your existing file)
export interface Batch {
  id: string;
  name: string;
  course_id: string;
  teacher_id: string;
  schedule_days: string[];
  start_time: string;
  end_time: string;
  start_date: string;
  end_date: string;
  capacity: number;
  status: BatchStatus;
  created_by: string;
  created_at: string;
  updated_at: string;
}

export type BatchStatus = 'draft' | 'upcoming' | 'active' | 'completed' | 'archived';

export interface BatchEnrollment {
  id: string;
  batch_id: string;
  student_id: string;
  status: EnrollmentStatus;
  completion_percentage: number;
  enrolled_at: string;
  completed_at: string | null;
  withdrawn_at: string | null;
  created_at: string;
  updated_at: string;
}

export type EnrollmentStatus = 'active' | 'completed' | 'withdrawn' | 'suspended';

export interface BatchLesson {
  id: string;
  batch_id: string;
  title: string;
  description: string | null;
  lesson_number: number;
  lesson_type: LessonType;
  lesson_date: string;
  start_time: string | null;
  end_time: string | null;
  duration: string | null;
  recording_url: string | null;
  thumbnail_url: string | null;
  meeting_link: string | null;
  meeting_id: string | null;
  meeting_password: string | null;
  status: LessonStatus;
  created_by: string;
  created_at: string;
  updated_at: string;
}

export type LessonType = 'live' | 'uploaded' | 'hybrid';
export type LessonStatus = 'scheduled' | 'ongoing' | 'completed' | 'cancelled';

export interface BatchAttendance {
  id: string;
  batch_id: string;
  student_id: string;
  lesson_id: string | null;
  session_date: string;
  status: AttendanceStatus;
  check_in_time: string | null;
  check_out_time: string | null;
  notes: string | null;
  marked_by: string;
  marked_at: string;
  created_at: string;
  updated_at: string;
}

export type AttendanceStatus = 'present' | 'absent' | 'late' | 'excused';

export interface BatchStats {
  batch_id: string;
  total_students: number;
  active_students: number;
  total_lessons: number;
  completed_lessons: number;
  average_attendance: number;
  latest_lesson_id: string | null;
  latest_lesson_title: string | null;
  latest_lesson_date: string | null;
  latest_lesson_duration: string | null;
  progress_percentage: number;
  next_class_date: string | null;
  next_class_time: string | null;
  updated_at: string;
}

export interface BatchWithDetails extends Batch {
  course?: {
    id: string;
    title: string;
    category: string;
    description: string;
  };
  teacher?: {
    id: string;
    name: string;
    email: string;
    avatar_url: string | null;
  };
  stats?: BatchStats;
}

export interface BatchListItem {
  id: string;
  name: string;
  course: string;
  schedule: string;
  startDate: string;
  endDate: string;
  students: number;
  capacity: number;
  teacher: string;
  status: BatchStatus;
  attendance: number;
  nextClass: string;
  progress: number;
  latestLesson: {
    title: string;
    date: string;
    duration: string;
  } | null;
}

export interface DashboardStats {
  totalBatches: number;
  activeBatches: number;
  totalStudents: number;
  avgAttendance: number;
}

export interface BatchFormData {
  name: string;
  course_id: string;
  teacher_id: string;
  schedule_days: string[];
  start_time: string;
  end_time: string;
  start_date: string;
  end_date: string;
  capacity: number;
  status: BatchStatus;
}

export interface BatchFilters {
  status?: BatchStatus[];
  teacher_id?: string;
  course_id?: string;
  search?: string;
}

export interface BatchesResponse {
  batches: BatchWithDetails[];
  stats: DashboardStats;
}

export interface CreateBatchResponse {
  batch: Batch;
  stats: BatchStats;
}

export interface UpdateBatchResponse {
  batch: Batch;
}

export interface DeleteBatchResponse {
  success: boolean;
  message: string;
}

export interface TimeSlot {
  start: string;
  end: string;
}

export interface ScheduleDisplay {
  days: string;
  time: string;
}

export type FormatSchedule = (days: string[], startTime: string, endTime: string) => string;
export type FormatNextClass = (stats: BatchStats, batch: Batch) => string;
export type CalculateProgress = (startDate: string, endDate: string) => number;
export type FormatDuration = (duration: string | null) => string;
