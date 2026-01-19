// src/types/schedule.ts

export type ScheduleType = 'class' | 'exam' | 'workshop' | 'seminar' | 'event';
export type ScheduleStatus = 'scheduled' | 'ongoing' | 'completed' | 'cancelled' | 'rescheduled';

export interface Schedule {
  id: string;
  batch_id: string;
  course_id: string;
  teacher_id: string;
  
  // Schedule Details
  title: string;
  description?: string;
  schedule_date: string; // ISO date string
  start_time: string; // HH:MM:SS
  end_time: string; // HH:MM:SS
  duration_minutes?: number;
  
  // Location
  room: string;
  location_details?: string;
  
  // Type and Status
  schedule_type: ScheduleType;
  status: ScheduleStatus;
  
  // Attendance
  total_students: number;
  present_count: number;
  absent_count: number;
  
  // Notes and Materials
  notes?: string;
  materials_url?: string[];
  recording_url?: string;
  
  // Metadata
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
  schedule_type: ScheduleType;
  notes?: string;
}

export interface ScheduleFilters {
  batch_id?: string;
  course_id?: string;
  teacher_id?: string;
  schedule_type?: ScheduleType;
  status?: ScheduleStatus;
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

// Batch and Course types for dropdowns
export interface BatchOption {
  id: string;
  name: string;
  course_id: string;
  teacher_id: string;
}

export interface CourseOption {
  id: string;
  title: string;
  instructor_id: string;
}

export interface TeacherOption {
  id: string;
  name: string;
  email: string;
}