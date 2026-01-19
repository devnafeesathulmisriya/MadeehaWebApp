// src/types/settings.ts

export interface UserProfile {
  id: string;
  role: 'admin' | 'teacher' | 'student';
  name: string;
  email: string;
  phone: string | null;
  avatar_url: string | null;
  created_at: string;
  updated_at: string;
  role_specific?: StudentProfile | TeacherProfile | null;
}

export interface StudentProfile {
  enrollment_date: string;
  batch: string;
  status: string;
  date_of_birth: string | null;
  gender: string | null;
  address: string | null;
  emergency_contact: string | null;
  emergency_phone: string | null;
}

export interface TeacherProfile {
  specializations: string[];
  experience: string;
  rating: number;
  courses: number;
  students: number;
}

export interface NotificationPreferences {
  id: string;
  user_id: string;
  email_notifications: boolean;
  new_enrollment_alerts: boolean;
  payment_notifications: boolean;
  course_completion_alerts: boolean;
  weekly_reports: boolean;
  event_reminders: boolean;
  in_app_notifications: boolean;
}

export interface AcademySettings {
  academy_logo_url: string;
  academy_name: string;
  academy_tagline: string;
  [key: string]: string;
}

export interface AcademicYear {
  id: string;
  year_name: string;
  start_date: string;
  end_date: string;
  is_current: boolean;
  status: 'active' | 'archived' | 'upcoming';
  breaks: TermBreak[];
}

export interface TermBreak {
  id: string;
  break_name: string;
  start_date: string;
  end_date: string;
  description: string | null;
}

export interface UpdateProfileData {
  name?: string;
  email?: string;
  phone?: string;
  avatar_url?: string;
}

export interface UpdateNotificationData {
  email_notifications?: boolean;
  new_enrollment_alerts?: boolean;
  payment_notifications?: boolean;
  course_completion_alerts?: boolean;
  weekly_reports?: boolean;
  event_reminders?: boolean;
  in_app_notifications?: boolean;
}

export interface CreateTermBreakData {
  academic_year_id: string;
  break_name: string;
  start_date: string;
  end_date: string;
  description?: string;
}

export interface PasswordChangeData {
  currentPassword: string;
  newPassword: string;
  confirmPassword: string;
}