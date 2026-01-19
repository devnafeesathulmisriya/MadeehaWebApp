// Raw database types
export interface BatchLesson {
  id: string;
  batch_id: string;
  title: string;
  description: string | null;
  lesson_number: number | null;
  lesson_type: 'live' | 'uploaded' | 'hybrid' | null;
  lesson_date: string;
  start_time: string | null;
  end_time: string | null;
  duration: string | null; // PostgreSQL interval
  recording_url: string | null;
  thumbnail_url: string | null;
  meeting_link: string | null;
  meeting_id: string | null;
  meeting_password: string | null;
  status: 'scheduled' | 'ongoing' | 'completed' | 'cancelled';
  scheduled_publish_time: string | null; // NEW: ISO timestamp for scheduled publishing
  is_published: boolean; // NEW: Whether students can access this lesson
  created_by: string;
  created_at: string;
  updated_at: string;
}

// UI-friendly list item
export interface LessonListItem {
  id: string;
  title: string;
  date: string; // Formatted: "18 Nov 2025"
  rawDate: string; // ISO for filtering
  duration: string; // "45:30"
  durationSeconds: number; // For player
  description: string;
  module: string;
  recordingUrl: string | null;
  thumbnailUrl: string | null;
  type: 'live' | 'uploaded' | 'hybrid' | null;
  status: string;
}

// Stats for the archive page
export interface LessonArchiveStats {
  totalLessons: number;
  totalDuration: string; // "6h 32m"
  thisMonthCount: number;
  latestUpload: string; // "Today" or date
}

// Form data for uploading lessons (matches UploadAudioModal output)
export interface LessonUploadFormData {
  title: string;
  description: string;
  lesson_date: string; // Changed from 'date' to match modal
  file: File | null;
  uploadType: 'immediate' | 'scheduled';
  scheduled_publish_time: string | null; // Full ISO timestamp
  is_published: boolean;
  status: 'scheduled' | 'completed';
}