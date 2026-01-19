import { useState } from 'react';
import { supabase } from '../lib/supabaseClient';
import { useAuth } from '../contexts/AuthContext';
import {
  Assessment,
  Submission,
  QuizAnswer,
} from '../types/assessment';

export function useStudentSubmission() {
  const { user, profile } = useAuth();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // ============================================
  // FETCH STUDENT BATCH IDs
  // ============================================
  const getStudentBatchIds = async (): Promise<string[]> => {
    try {
      if (!user || !profile || profile.role !== 'student') {
        return [];
      }

      // Find student record
      const { data: studentData, error: studentError } = await supabase
        .from('students')
        .select('id')
        .eq('user_id', user.id)
        .single();

      if (studentError || !studentData) return [];

      // Get batch enrollments
      const { data: enrollments, error: enrollError } = await supabase
        .from('batch_enrollments')
        .select('batch_id')
        .eq('student_id', studentData.id)
        .eq('status', 'active');

      if (enrollError) throw enrollError;

      return (enrollments || []).map((e) => e.batch_id);
    } catch (err: any) {
      console.error('Error fetching student batches:', err);
      return [];
    }
  };

  // ============================================
  // FETCH STUDENT'S BATCH ASSESSMENTS
  // ============================================
  const fetchStudentAssessments = async (): Promise<Assessment[]> => {
    try {
      setLoading(true);
      setError(null);

      const batchIds = await getStudentBatchIds();
      if (batchIds.length === 0) {
        return [];
      }

      const { data, error: fetchError } = await supabase
        .from('assessments')
        .select(`
          *,
          courses(title),
          batches(name)
        `)
        .in('batch_id', batchIds)
        .eq('status', 'published')
        .order('due_date', { ascending: false });

      if (fetchError) throw fetchError;

      return (data || []).map((assessment: any) => ({
        ...assessment,
        course_title: assessment.courses?.title,
        batch_name: assessment.batches?.name,
      }));
    } catch (err: any) {
      setError(err.message);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  // ============================================
  // FETCH SINGLE ASSESSMENT WITH SUBMISSION STATUS
  // ============================================
  const fetchAssessmentWithSubmission = async (
    assessmentId: string
  ): Promise<{ assessment: Assessment | null; submission: Submission | null }> => {
    try {
      setLoading(true);
      setError(null);

      if (!user) throw new Error('Not authenticated');

      // Get student ID
      const { data: studentData, error: studentError } = await supabase
        .from('students')
        .select('id')
        .eq('user_id', user.id)
        .single();

      if (studentError || !studentData) {
        throw new Error('Student profile not found');
      }

      // Fetch assessment
      const { data: assessmentData, error: assessmentError } = await supabase
        .from('assessments')
        .select(`
          *,
          courses(title),
          batches(name)
        `)
        .eq('id', assessmentId)
        .single();

      if (assessmentError) throw assessmentError;

      const assessment: Assessment = {
        ...assessmentData,
        course_title: assessmentData.courses?.title,
        batch_name: assessmentData.batches?.name,
      };

      // Check if student already submitted
      const { data: submissionData, error: submissionError } = await supabase
        .from('submissions')
        .select('*')
        .eq('assessment_id', assessmentId)
        .eq('student_id', studentData.id)
        .maybeSingle();

      return {
        assessment,
        submission: submissionData || null,
      };
    } catch (err: any) {
      setError(err.message);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  // ============================================
  // SUBMIT QUIZ - FIXED
  // ============================================
  const submitQuiz = async (
    assessmentId: string,
    answers: QuizAnswer[]
  ): Promise<void> => {
    try {
      setLoading(true);
      setError(null);

      if (!user) throw new Error('Not authenticated');

      const { data: studentData, error: studentError } = await supabase
        .from('students')
        .select('id')
        .eq('user_id', user.id)
        .single();

      if (studentError || !studentData) {
        throw new Error('Student profile not found');
      }

      // FIXED: Store answers array directly, not nested
      const { error: insertError } = await supabase
        .from('submissions')
        .insert({
          assessment_id: assessmentId,
          student_id: studentData.id,
          answers: answers,  // Changed from { answers } to just answers
          submitted_at: new Date().toISOString(),
          status: 'submitted',
        });

      if (insertError) throw insertError;
    } catch (err: any) {
      setError(err.message);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  // ============================================
  // SUBMIT EXAM/ASSIGNMENT (FILE UPLOAD)
  // ============================================
  const submitFileAssessment = async (
    assessmentId: string,
    file: File,
    textAnswer?: string
  ): Promise<void> => {
    try {
      setLoading(true);
      setError(null);

      if (!user) throw new Error('Not authenticated');

      const { data: studentData, error: studentError } = await supabase
        .from('students')
        .select('id')
        .eq('user_id', user.id)
        .single();

      if (studentError || !studentData) {
        throw new Error('Student profile not found');
      }

      // Upload file
      const fileExt = file.name.split('.').pop();
      const fileName = `${studentData.id}/${assessmentId}/${Date.now()}.${fileExt}`;

      const { error: uploadError } = await supabase.storage
        .from('submissions')
        .upload(fileName, file);

      if (uploadError) throw uploadError;

      const { data: urlData } = supabase.storage
        .from('submissions')
        .getPublicUrl(fileName);

      // Insert submission
      const { error: insertError } = await supabase
        .from('submissions')
        .insert({
          assessment_id: assessmentId,
          student_id: studentData.id,
          file_url: urlData.publicUrl,
          file_type: file.type,
          text_answer: textAnswer,
          submitted_at: new Date().toISOString(),
          status: 'submitted',
        });

      if (insertError) throw insertError;
    } catch (err: any) {
      setError(err.message);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  // ============================================
  // SUBMIT RECITATION (RECORDING)
  // ============================================
  const submitRecitation = async (
    assessmentId: string,
    recording: File
  ): Promise<void> => {
    try {
      setLoading(true);
      setError(null);

      if (!user) throw new Error('Not authenticated');

      const { data: studentData, error: studentError } = await supabase
        .from('students')
        .select('id')
        .eq('user_id', user.id)
        .single();

      if (studentError || !studentData) {
        throw new Error('Student profile not found');
      }

      // Upload recording
      const fileExt = recording.name.split('.').pop();
      const fileName = `${studentData.id}/${assessmentId}/${Date.now()}.${fileExt}`;

      const { error: uploadError } = await supabase.storage
        .from('submissions')
        .upload(fileName, recording);

      if (uploadError) throw uploadError;

      const { data: urlData } = supabase.storage
        .from('submissions')
        .getPublicUrl(fileName);

      // Insert submission
      const { error: insertError } = await supabase
        .from('submissions')
        .insert({
          assessment_id: assessmentId,
          student_id: studentData.id,
          recording_url: urlData.publicUrl,
          submitted_at: new Date().toISOString(),
          status: 'submitted',
        });

      if (insertError) throw insertError;
    } catch (err: any) {
      setError(err.message);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  // ============================================
  // SUBMIT HOMEWORK (TEXT/FILE/BOTH)
  // ============================================
  const submitHomework = async (
    assessmentId: string,
    textAnswer?: string,
    file?: File
  ): Promise<void> => {
    try {
      setLoading(true);
      setError(null);

      if (!user) throw new Error('Not authenticated');

      const { data: studentData, error: studentError } = await supabase
        .from('students')
        .select('id')
        .eq('user_id', user.id)
        .single();

      if (studentError || !studentData) {
        throw new Error('Student profile not found');
      }

      let fileUrl: string | undefined;

      // Upload file if provided
      if (file) {
        const fileExt = file.name.split('.').pop();
        const fileName = `${studentData.id}/${assessmentId}/${Date.now()}.${fileExt}`;

        const { error: uploadError } = await supabase.storage
          .from('submissions')
          .upload(fileName, file);

        if (uploadError) throw uploadError;

        const { data: urlData } = supabase.storage
          .from('submissions')
          .getPublicUrl(fileName);

        fileUrl = urlData.publicUrl;
      }

      // Insert submission
      const { error: insertError } = await supabase
        .from('submissions')
        .insert({
          assessment_id: assessmentId,
          student_id: studentData.id,
          text_answer: textAnswer,
          file_url: fileUrl,
          file_type: file?.type,
          submitted_at: new Date().toISOString(),
          status: 'submitted',
        });

      if (insertError) throw insertError;
    } catch (err: any) {
      setError(err.message);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  // ============================================
// REQUEST REVALUATION
// ============================================
const requestRevaluation = async (
  submissionId: string,
  reason: string
): Promise<void> => {
  try {
    setLoading(true);
    setError(null);
    
    if (!user) throw new Error('Not authenticated');
    
    const { error: updateError } = await supabase
      .from('submissions')
      .update({
        revaluation_requested: true,
        revaluation_reason: reason,
        revaluation_status: 'pending',
        revaluation_requested_at: new Date().toISOString(),
        status: 'revaluation_pending',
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
    fetchStudentAssessments,
    fetchAssessmentWithSubmission,
    submitQuiz,
    submitFileAssessment,
    submitRecitation,
    requestRevaluation, // NEW
    submitHomework,
  };
}