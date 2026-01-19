import { useState, useEffect } from 'react';
import { supabase } from '../lib/supabaseClient';
import { useAuth } from '../contexts/AuthContext';
import {
  Assessment,
  AssessmentStats,
  Submission,
  QuizFormData,
  ExamFormData,
  AssignmentFormData,
  RecitationFormData,
  HomeworkFormData,
} from '../types/assessment';

export function useAssessment() {
  const { user } = useAuth();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // ============================================
  // FETCH ASSESSMENTS
  // ============================================
  const fetchAssessments = async (filters?: {
    status?: string;
    type?: string;
    course_id?: string;
    batch_id?: string;
  }): Promise<AssessmentStats[]> => {
    try {
      setLoading(true);
      setError(null);

      let query = supabase
        .from('assessment_stats')
        .select('*')
        .order('due_date', { ascending: false });

      if (filters?.status && filters.status !== 'all') {
        query = query.eq('status', filters.status);
      }
      if (filters?.type) {
        query = query.eq('type', filters.type);
      }
      if (filters?.course_id) {
        query = query.eq('course_id', filters.course_id);
      }
      if (filters?.batch_id) {
        query = query.eq('batch_id', filters.batch_id);
      }

      const { data, error: fetchError } = await query;

      if (fetchError) throw fetchError;
      return data || [];
    } catch (err: any) {
      setError(err.message);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  // ============================================
  // FETCH SINGLE ASSESSMENT
  // ============================================
  const fetchAssessment = async (id: string): Promise<Assessment | null> => {
    try {
      setLoading(true);
      setError(null);

      const { data, error: fetchError } = await supabase
        .from('assessments')
        .select(`
          *,
          courses(title),
          batches(name),
          user_profiles!assessments_created_by_fkey(name)
        `)
        .eq('id', id)
        .single();

      if (fetchError) throw fetchError;

      return {
        ...data,
        course_title: data.courses?.title,
        batch_name: data.batches?.name,
        creator_name: data.user_profiles?.name,
      };
    } catch (err: any) {
      setError(err.message);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  // ============================================
  // CREATE QUIZ
  // ============================================
  const createQuiz = async (formData: QuizFormData): Promise<Assessment> => {
    try {
      setLoading(true);
      setError(null);

      if (!user) throw new Error('Not authenticated');

      const { data, error: createError } = await supabase
        .from('assessments')
        .insert({
          title: formData.title,
          description: formData.description,
          type: 'quiz',
          course_id: formData.course_id,
          batch_id: formData.batch_id,
          created_by: user.id,
          total_marks: formData.total_marks,
          duration_minutes: formData.duration_minutes,
          due_date: formData.due_date,
          instructions: formData.instructions,
          questions: { questions: formData.questions },
          status: 'draft',
        })
        .select()
        .single();

      if (createError) throw createError;
      return data;
    } catch (err: any) {
      setError(err.message);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  // ============================================
  // CREATE EXAM
  // ============================================
  const createExam = async (formData: ExamFormData): Promise<Assessment> => {
    try {
      setLoading(true);
      setError(null);

      if (!user) throw new Error('Not authenticated');

      let examFileUrl = formData.exam_file_url;

      // Upload file if provided
      if (formData.exam_file) {
        const fileExt = formData.exam_file.name.split('.').pop();
        const fileName = `${user.id}/${Date.now()}.${fileExt}`;
        
        const { error: uploadError } = await supabase.storage
          .from('assessments')
          .upload(fileName, formData.exam_file);

        if (uploadError) throw uploadError;

        const { data: urlData } = supabase.storage
          .from('assessments')
          .getPublicUrl(fileName);

        examFileUrl = urlData.publicUrl;
      }

      const { data, error: createError } = await supabase
        .from('assessments')
        .insert({
          title: formData.title,
          description: formData.description,
          type: 'exam',
          course_id: formData.course_id,
          batch_id: formData.batch_id,
          created_by: user.id,
          total_marks: formData.total_marks,
          duration_minutes: formData.duration_minutes,
          due_date: formData.due_date,
          instructions: formData.instructions,
          exam_file_url: examFileUrl,
          status: 'draft',
        })
        .select()
        .single();

      if (createError) throw createError;
      return data;
    } catch (err: any) {
      setError(err.message);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  // ============================================
  // CREATE ASSIGNMENT
  // ============================================
  const createAssignment = async (formData: AssignmentFormData): Promise<Assessment> => {
    try {
      setLoading(true);
      setError(null);

      if (!user) throw new Error('Not authenticated');

      const { data, error: createError } = await supabase
        .from('assessments')
        .insert({
          title: formData.title,
          description: formData.description,
          type: 'assignment',
          course_id: formData.course_id,
          batch_id: formData.batch_id,
          created_by: user.id,
          total_marks: formData.total_marks,
          due_date: formData.due_date,
          instructions: formData.instructions,
          allowed_formats: formData.allowed_formats,
          status: 'draft',
        })
        .select()
        .single();

      if (createError) throw createError;
      return data;
    } catch (err: any) {
      setError(err.message);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  // ============================================
  // CREATE RECITATION
  // ============================================
  const createRecitation = async (formData: RecitationFormData): Promise<Assessment> => {
    try {
      setLoading(true);
      setError(null);

      if (!user) throw new Error('Not authenticated');

      const { data, error: createError } = await supabase
        .from('assessments')
        .insert({
          title: formData.title,
          description: formData.description,
          type: 'recitation',
          course_id: formData.course_id,
          batch_id: formData.batch_id,
          created_by: user.id,
          total_marks: formData.total_marks,
          due_date: formData.due_date,
          instructions: formData.instructions,
          evaluation_criteria: { criteria: formData.criteria },
          status: 'draft',
        })
        .select()
        .single();

      if (createError) throw createError;
      return data;
    } catch (err: any) {
      setError(err.message);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  // ============================================
  // CREATE HOMEWORK
  // ============================================
  const createHomework = async (formData: HomeworkFormData): Promise<Assessment> => {
    try {
      setLoading(true);
      setError(null);

      if (!user) throw new Error('Not authenticated');

      const { data, error: createError } = await supabase
        .from('assessments')
        .insert({
          title: formData.title,
          description: formData.description,
          type: 'homework',
          course_id: formData.course_id,
          batch_id: formData.batch_id,
          created_by: user.id,
          total_marks: formData.total_marks,
          due_date: formData.due_date,
          task_details: formData.task_details,
          submission_type: formData.submission_type,
          status: 'draft',
        })
        .select()
        .single();

      if (createError) throw createError;
      return data;
    } catch (err: any) {
      setError(err.message);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  // ============================================
  // PUBLISH ASSESSMENT
  // ============================================
  const publishAssessment = async (id: string): Promise<void> => {
    try {
      setLoading(true);
      setError(null);

      const { error: updateError } = await supabase
        .from('assessments')
        .update({
          status: 'published',
          published_at: new Date().toISOString(),
        })
        .eq('id', id);

      if (updateError) throw updateError;
    } catch (err: any) {
      setError(err.message);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  // ============================================
  // FETCH SUBMISSIONS
  // ============================================
  const fetchSubmissions = async (assessmentId: string): Promise<Submission[]> => {
    try {
      setLoading(true);
      setError(null);

      const { data, error: fetchError } = await supabase
        .from('submissions')
        .select(`
          *,
          students(name, email),
          user_profiles!submissions_graded_by_fkey(name),
          assessments(title, type, total_marks)
        `)
        .eq('assessment_id', assessmentId)
        .order('submitted_at', { ascending: false });

      if (fetchError) throw fetchError;

      return (data || []).map((sub: any) => ({
        ...sub,
        student_name: sub.students?.name,
        student_email: sub.students?.email,
        grader_name: sub.user_profiles?.name,
        assessment_title: sub.assessments?.title,
        assessment_type: sub.assessments?.type,
        assessment_total_marks: sub.assessments?.total_marks,
      }));
    } catch (err: any) {
      setError(err.message);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  // ============================================
  // GRADE SUBMISSION
  // ============================================
  const gradeSubmission = async (
    submissionId: string,
    marksObtained: number,
    feedback?: string,
    criteriaScores?: any
  ): Promise<void> => {
    try {
      setLoading(true);
      setError(null);

      if (!user) throw new Error('Not authenticated');

      const { error: updateError } = await supabase
        .from('submissions')
        .update({
          marks_obtained: marksObtained,
          feedback,
          criteria_scores: criteriaScores,
          graded_by: user.id,
          graded_at: new Date().toISOString(),
          status: 'graded',
        })
        .eq('id', submissionId);

      if (updateError) throw updateError;
    } catch (err: any) {
      setError(err.message);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  // ============================================
  // DELETE ASSESSMENT
  // ============================================
  const deleteAssessment = async (id: string): Promise<void> => {
    try {
      setLoading(true);
      setError(null);

      const { error: deleteError } = await supabase
        .from('assessments')
        .delete()
        .eq('id', id);

      if (deleteError) throw deleteError;
    } catch (err: any) {
      setError(err.message);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const updateAssessmentStatus = async (id: string, status: string): Promise<void> => {
  try {
    setLoading(true);
    setError(null);

    const updateData: any = { status };

    // If publishing, set published_at timestamp
    if (status === 'published') {
      updateData.published_at = new Date().toISOString();
    }

    const { error: updateError } = await supabase
      .from('assessments')
      .update(updateData)
      .eq('id', id);

    if (updateError) throw updateError;
  } catch (err: any) {
    setError(err.message);
    throw err;
  } finally {
    setLoading(false);
  }
};

// ============================================
// UPDATE QUIZ
// ============================================
const updateQuiz = async (id: string, formData: QuizFormData): Promise<Assessment> => {
  try {
    setLoading(true);
    setError(null);

    if (!user) throw new Error('Not authenticated');

    const { data, error: updateError } = await supabase
      .from('assessments')
      .update({
        title: formData.title,
        description: formData.description,
        course_id: formData.course_id,
        batch_id: formData.batch_id,
        total_marks: formData.total_marks,
        duration_minutes: formData.duration_minutes,
        due_date: formData.due_date,
        instructions: formData.instructions,
        questions: { questions: formData.questions },
        updated_at: new Date().toISOString(),
      })
      .eq('id', id)
      .select()
      .single();

    if (updateError) throw updateError;
    return data;
  } catch (err: any) {
    setError(err.message);
    throw err;
  } finally {
    setLoading(false);
  }
};

// ============================================
// UPDATE EXAM
// ============================================
const updateExam = async (id: string, formData: ExamFormData): Promise<Assessment> => {
  try {
    setLoading(true);
    setError(null);

    if (!user) throw new Error('Not authenticated');

    let examFileUrl = formData.exam_file_url;

    // Upload new file if provided
    if (formData.exam_file) {
      const fileExt = formData.exam_file.name.split('.').pop();
      const fileName = `${user.id}/${Date.now()}.${fileExt}`;
      
      const { error: uploadError } = await supabase.storage
        .from('assessments')
        .upload(fileName, formData.exam_file);

      if (uploadError) throw uploadError;

      const { data: urlData } = supabase.storage
        .from('assessments')
        .getPublicUrl(fileName);

      examFileUrl = urlData.publicUrl;
    }

    const { data, error: updateError } = await supabase
      .from('assessments')
      .update({
        title: formData.title,
        description: formData.description,
        course_id: formData.course_id,
        batch_id: formData.batch_id,
        total_marks: formData.total_marks,
        duration_minutes: formData.duration_minutes,
        due_date: formData.due_date,
        instructions: formData.instructions,
        exam_file_url: examFileUrl,
        updated_at: new Date().toISOString(),
      })
      .eq('id', id)
      .select()
      .single();

    if (updateError) throw updateError;
    return data;
  } catch (err: any) {
    setError(err.message);
    throw err;
  } finally {
    setLoading(false);
  }
};

// ============================================
// UPDATE ASSIGNMENT
// ============================================
const updateAssignment = async (id: string, formData: AssignmentFormData): Promise<Assessment> => {
  try {
    setLoading(true);
    setError(null);

    if (!user) throw new Error('Not authenticated');

    const { data, error: updateError } = await supabase
      .from('assessments')
      .update({
        title: formData.title,
        description: formData.description,
        course_id: formData.course_id,
        batch_id: formData.batch_id,
        total_marks: formData.total_marks,
        due_date: formData.due_date,
        instructions: formData.instructions,
        allowed_formats: formData.allowed_formats,
        updated_at: new Date().toISOString(),
      })
      .eq('id', id)
      .select()
      .single();

    if (updateError) throw updateError;
    return data;
  } catch (err: any) {
    setError(err.message);
    throw err;
  } finally {
    setLoading(false);
  }
};

// ============================================
// UPDATE RECITATION
// ============================================
const updateRecitation = async (id: string, formData: RecitationFormData): Promise<Assessment> => {
  try {
    setLoading(true);
    setError(null);

    if (!user) throw new Error('Not authenticated');

    const { data, error: updateError } = await supabase
      .from('assessments')
      .update({
        title: formData.title,
        description: formData.description,
        course_id: formData.course_id,
        batch_id: formData.batch_id,
        total_marks: formData.total_marks,
        due_date: formData.due_date,
        instructions: formData.instructions,
        evaluation_criteria: { criteria: formData.criteria },
        updated_at: new Date().toISOString(),
      })
      .eq('id', id)
      .select()
      .single();

    if (updateError) throw updateError;
    return data;
  } catch (err: any) {
    setError(err.message);
    throw err;
  } finally {
    setLoading(false);
  }
};

// ============================================
// UPDATE HOMEWORK
// ============================================
const updateHomework = async (id: string, formData: HomeworkFormData): Promise<Assessment> => {
  try {
    setLoading(true);
    setError(null);

    if (!user) throw new Error('Not authenticated');

    const { data, error: updateError } = await supabase
      .from('assessments')
      .update({
        title: formData.title,
        description: formData.description,
        course_id: formData.course_id,
        batch_id: formData.batch_id,
        total_marks: formData.total_marks,
        due_date: formData.due_date,
        task_details: formData.task_details,
        submission_type: formData.submission_type,
        updated_at: new Date().toISOString(),
      })
      .eq('id', id)
      .select()
      .single();

    if (updateError) throw updateError;
    return data;
  } catch (err: any) {
    setError(err.message);
    throw err;
  } finally {
    setLoading(false);
  }
};

// ============================================
// UPLOAD MARKED PAPER
// ============================================
const uploadMarkedPaper = async (
  submissionId: string,
  file: File
): Promise<void> => {
  try {
    setLoading(true);
    setError(null);
    
    if (!user) throw new Error('Not authenticated');
    
    // Upload marked paper file
    const fileExt = file.name.split('.').pop();
    const fileName = `marked-papers/${submissionId}/${Date.now()}.${fileExt}`;
    
    const { error: uploadError } = await supabase.storage
      .from('submissions')
      .upload(fileName, file);
    
    if (uploadError) throw uploadError;
    
    const { data: urlData } = supabase.storage
      .from('submissions')
      .getPublicUrl(fileName);
    
    // Update submission with marked paper URL
    const { error: updateError } = await supabase
      .from('submissions')
      .update({
        marked_paper_url: urlData.publicUrl,
        updated_at: new Date().toISOString(),
      })
      .eq('id', submissionId);
    
    if (updateError) throw updateError;
  } catch (err: any) {
    setError(err.message);
    throw err;
  } finally {
    setLoading(false);
  }
};

// ============================================
// UPDATE GRADING WITH MARKED PAPER
// ============================================
const gradeSubmissionWithMarkedPaper = async (
  submissionId: string,
  marksObtained: number,
  feedback?: string,
  criteriaScores?: any,
  markedPaperFile?: File
): Promise<void> => {
  try {
    setLoading(true);
    setError(null);
    
    if (!user) throw new Error('Not authenticated');
    
    let markedPaperUrl: string | undefined;
    
    // Upload marked paper if provided
    if (markedPaperFile) {
      const fileExt = markedPaperFile.name.split('.').pop();
      const fileName = `marked-papers/${submissionId}/${Date.now()}.${fileExt}`;
      
      const { error: uploadError } = await supabase.storage
        .from('submissions')
        .upload(fileName, markedPaperFile);
      
      if (uploadError) throw uploadError;
      
      const { data: urlData } = supabase.storage
        .from('submissions')
        .getPublicUrl(fileName);
      
      markedPaperUrl = urlData.publicUrl;
    }
    
    const { error: updateError } = await supabase
      .from('submissions')
      .update({
        marks_obtained: marksObtained,
        feedback,
        criteria_scores: criteriaScores,
        marked_paper_url: markedPaperUrl,
        graded_by: user.id,
        graded_at: new Date().toISOString(),
        status: 'graded',
        updated_at: new Date().toISOString(),
      })
      .eq('id', submissionId);
    
    if (updateError) throw updateError;
  } catch (err: any) {
    setError(err.message);
    throw err;
  } finally {
    setLoading(false);
  }
};

  return {
    loading,
    error,
    fetchAssessments,
    fetchAssessment,
    createQuiz,
    createExam,
    createAssignment,
    createRecitation,
    createHomework,
    updateQuiz,           // NEW
    updateExam,           // NEW
    updateAssignment,     // NEW
    updateRecitation,     // NEW
    updateHomework,       // NEW
    updateAssessmentStatus, // NEW
    publishAssessment,
    fetchSubmissions,
     gradeSubmissionWithMarkedPaper, // NEW
  uploadMarkedPaper, // NEW
    gradeSubmission,
    deleteAssessment,
  };
}