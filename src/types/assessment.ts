// ============================================
// ASSESSMENT TYPES
// ============================================

export type AssessmentType = 'quiz' | 'exam' | 'assignment' | 'recitation' | 'homework';
export type AssessmentStatus = 'draft' | 'published' | 'closed' | 'archived';
export type SubmissionStatus = 'submitted' | 'graded' | 'returned' | 'late' | 'revaluation_pending';

// ============================================
// QUIZ TYPES
// ============================================

export type QuestionType = 'mcq' | 'true-false' | 'short-answer';

export interface QuizQuestion {
  id: string;
  type: QuestionType;
  question: string;
  marks: number;
  
  // For MCQ
  options?: string[];
  correctAnswer?: string | number; // index for MCQ, string for others
  
  // For short answer
  expectedAnswer?: string;
}

export interface QuizData {
  questions: QuizQuestion[];
}

// ============================================
// RECITATION TYPES
// ============================================

export interface RecitationCriterion {
  id: string;
  name: string;
  description?: string;
  marks: number;
}

export interface RecitationData {
  criteria: RecitationCriterion[];
}

// ============================================
// MAIN ASSESSMENT INTERFACE
// ============================================

export interface Assessment {
  id: string;
  title: string;
  description?: string;
  type: AssessmentType;
  course_id: string;
  batch_id: string;
  created_by: string;
  total_marks: number;
  duration_minutes?: number;
  due_date: string;
  instructions?: string;
  status: AssessmentStatus;
  
  // Type-specific data
  questions?: QuizData;
  exam_file_url?: string;
  allowed_formats?: string[];
  evaluation_criteria?: RecitationData;
  task_details?: string;
  submission_type?: 'file' | 'text' | 'both';
  
  created_at: string;
  updated_at: string;
  published_at?: string;
  
  // Populated fields
  course_title?: string;
  batch_name?: string;
  creator_name?: string;
}

// ============================================
// SUBMISSION TYPES
// ============================================

export interface QuizAnswer {
  question_id: string;
  answer: string | number;
}

export interface RecitationScore {
  criterion_id: string;
  score: number;
  remarks?: string;
}

export interface Submission {
  id: string;
  assessment_id: string;
  student_id: string;
  
  // Different submission types
  answers?: QuizAnswer[];
  file_url?: string;
  file_type?: string;
  text_answer?: string;
  recording_url?: string;
  
  submitted_at: string;
  
  // Grading
  marks_obtained?: number;
  feedback?: string;
  graded_by?: string;
  graded_at?: string;
  criteria_scores?: RecitationScore[];
  
  status: SubmissionStatus;
  
  created_at: string;
  updated_at: string;
  
  // Populated fields
  student_name?: string;
  student_email?: string;
  grader_name?: string;
  assessment_title?: string;
  assessment_type?: AssessmentType;
  assessment_total_marks?: number;
}

// ============================================
// ASSESSMENT STATS
// ============================================

export interface AssessmentStats {
  id: string;
  title: string;
  type: AssessmentType;
  status: AssessmentStatus;
  total_marks: number;
  due_date: string;
  course_title: string;
  batch_name: string;
  total_students: number;
  total_submissions: number;
  graded_submissions: number;
  average_score: number;
  submission_percentage: number;
}

// ============================================
// FORM DATA TYPES
// ============================================

export interface QuizFormData {
  title: string;
  description?: string;
  course_id: string;
  batch_id: string;
  total_marks: number;
  duration_minutes: number;
  due_date: string;
  instructions?: string;
  questions: QuizQuestion[];
}

export interface ExamFormData {
  title: string;
  description?: string;
  course_id: string;
  batch_id: string;
  total_marks: number;
  duration_minutes: number;
  due_date: string;
  instructions?: string;
  exam_file?: File;
  exam_file_url?: string;
}

export interface AssignmentFormData {
  title: string;
  description?: string;
  course_id: string;
  batch_id: string;
  total_marks: number;
  due_date: string;
  instructions?: string;
  allowed_formats: string[];
}

export interface RecitationFormData {
  title: string;
  description?: string;
  course_id: string;
  batch_id: string;
  total_marks: number;
  due_date: string;
  instructions?: string;
  criteria: RecitationCriterion[];
}

export interface HomeworkFormData {
  title: string;
  description?: string;
  course_id: string;
  batch_id: string;
  total_marks: number;
  due_date: string;
  task_details: string;
  submission_type: 'file' | 'text' | 'both';
}
// Update SubmissionStatus type


export type RevaluationStatus = 'none' | 'pending' | 'reviewed' | 'rejected';

// Update Submission interface
export interface Submission {
  id: string;
  assessment_id: string;
  student_id: string;
  
  // Different submission types
  answers?: QuizAnswer[];
  file_url?: string;
  file_type?: string;
  text_answer?: string;
  recording_url?: string;
  submitted_at: string;
  
  // Grading
  marks_obtained?: number;
  feedback?: string;
  graded_by?: string;
  graded_at?: string;
  criteria_scores?: RecitationScore[];
  status: SubmissionStatus;
  
  // NEW: Marked paper upload
  marked_paper_url?: string;
  
  // NEW: Revaluation
  revaluation_requested?: boolean;
  revaluation_reason?: string;
  revaluation_status?: RevaluationStatus;
  revaluation_requested_at?: string;
  
  created_at: string;
  updated_at: string;
  
  // Populated fields
  student_name?: string;
  student_email?: string;
  grader_name?: string;
  assessment_title?: string;
  assessment_type?: AssessmentType;
  assessment_total_marks?: number;
}
