export interface Course {
  id: string;
  title: string;
  description: string;
  category: string;
  level: 'beginner' | 'intermediate' | 'advanced';
  duration_weeks: number;
  price: number;
  instructor_id: string;
  instructor_name?: string;
  thumbnail_url?: string;
  status: 'draft' | 'published' | 'archived';
  enrolled_students: number;
  max_students: number;
  start_date?: string;
  end_date?: string;
  syllabus?: string;
  prerequisites?: string[];
  learning_outcomes?: string[];
  created_at: string;
  updated_at: string;
}

export interface CourseFormData {
  title: string;
  description: string;
  category: string;
  level: 'beginner' | 'intermediate' | 'advanced';
  duration_weeks: number;
  price: number;
  instructor_id: string;
  thumbnail_url?: string;
  status: 'draft' | 'published' | 'archived';
  max_students: number;
  start_date?: string;
  end_date?: string;
  syllabus?: string;
  prerequisites?: string[];
  learning_outcomes?: string[];
}

export interface CourseFilters {
  category?: string;
  level?: string;
  status?: string;
  search?: string;
}
