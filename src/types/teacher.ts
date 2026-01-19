// types/teacher.ts

export interface Teacher {
  id: string;
  name: string;
  role: string;
  email: string;
  phone: string;
  courses: number;
  students: number;
  rating: number;
  specializations: string[];
  experience: string;
  availability: 'Full-time' | 'Part-time';
  created_at: string;
  updated_at: string;
}

export interface TeacherFormData {
  name: string;
  role: string;
  email: string;
  phone: string;
  specializations: string[];
  experience: string;
  availability: 'Full-time' | 'Part-time';
}