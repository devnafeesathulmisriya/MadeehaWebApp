import { useState, useEffect } from 'react';
import { Download, CheckCircle, AlertCircle, XCircle, CheckCircle2, Upload, FileText, ExternalLink } from 'lucide-react';
import { Submission, Assessment, QuizAnswer } from '../../../types/assessment';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { useAssessment } from '../../../hooks/useAssessment';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { toast } from 'sonner';
import { supabase } from '@/lib/supabaseClient';
import { useAuth } from '@/contexts/AuthContext';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from '@/components/ui/dialog';
import { motion } from 'framer-motion';

interface ViewSubmissionsDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  assessmentId: string;
}

export function ViewSubmissionsDialog({ open, onOpenChange, assessmentId }: ViewSubmissionsDialogProps) {
  const { fetchSubmissions, fetchAssessment, gradeSubmission, loading } = useAssessment();
  const { user } = useAuth();
  const [submissions, setSubmissions] = useState<Submission[]>([]);
  const [assessment, setAssessment] = useState<Assessment | null>(null);
  const [selectedSubmission, setSelectedSubmission] = useState<Submission | null>(null);
  const [gradeData, setGradeData] = useState({ marks: 0, feedback: '' });
  const [criteriaScores, setCriteriaScores] = useState<any[]>([]);
  const [markedPaperFile, setMarkedPaperFile] = useState<File | null>(null);
  const [isGrading, setIsGrading] = useState(false);

  useEffect(() => {
    if (open && assessmentId) {
      loadData();
    }
  }, [open, assessmentId]);

  useEffect(() => {
    if (selectedSubmission) {
      setGradeData({
        marks: selectedSubmission.marks_obtained || 0,
        feedback: selectedSubmission.feedback || '',
      });

      if (selectedSubmission.criteria_scores) {
        setCriteriaScores(selectedSubmission.criteria_scores);
      }

      setMarkedPaperFile(null);
    }
  }, [selectedSubmission]);

  const loadData = async () => {
    try {
      const [assessmentData, submissionsData] = await Promise.all([
        fetchAssessment(assessmentId),
        fetchSubmissions(assessmentId)
      ]);

      setAssessment(assessmentData);
      setSubmissions(submissionsData);

      if (submissionsData.length > 0 && !selectedSubmission) {
        setSelectedSubmission(submissionsData[0]);
      }
    } catch (error: any) {
      console.error('Load data error:', error);
      toast.error('Failed to load data');
    }
  };

  const handleGrade = async () => {
    if (!selectedSubmission) {
      toast.error('No submission selected');
      return;
    }

    if (!user) {
      toast.error('Not authenticated');
      return;
    }

    let finalMarks = gradeData.marks;

    if (criteriaScores.length > 0) {
      finalMarks = criteriaScores.reduce((sum, c) => sum + (c.score || 0), 0);
    }

    if (finalMarks > (selectedSubmission.assessment_total_marks || 0)) {
      toast.error(`Marks cannot exceed ${selectedSubmission.assessment_total_marks}`);
      return;
    }

    if (finalMarks < 0) {
      toast.error('Marks cannot be negative');
      return;
    }

    setIsGrading(true);

    try {
      let markedPaperUrl: string | undefined;

      if (markedPaperFile) {
        const fileExt = markedPaperFile.name.split('.').pop();
        const fileName = `marked-papers/${selectedSubmission.id}/${Date.now()}.${fileExt}`;

        const { error: uploadError } = await supabase.storage
          .from('submissions')
          .upload(fileName, markedPaperFile);

        if (uploadError) {
          console.error('Upload error:', uploadError);
          throw new Error(`Failed to upload marked paper: ${uploadError.message}`);
        }

        const { data: urlData } = supabase.storage
          .from('submissions')
          .getPublicUrl(fileName);

        markedPaperUrl = urlData.publicUrl;
      }

      const updateData: any = {
        marks_obtained: finalMarks,
        feedback: gradeData.feedback || null,
        graded_by: user.id,
        graded_at: new Date().toISOString(),
        status: 'graded',
        updated_at: new Date().toISOString(),
      };

      if (criteriaScores.length > 0) {
        updateData.criteria_scores = criteriaScores;
      }

      if (markedPaperUrl) {
        updateData.marked_paper_url = markedPaperUrl;
      }

      // **NEW: If this submission has a pending revaluation, mark it as reviewed**
      if (selectedSubmission.revaluation_requested && selectedSubmission.revaluation_status === 'pending') {
        updateData.revaluation_status = 'reviewed';
      }

      const { error: updateError } = await supabase
        .from('submissions')
        .update(updateData)
        .eq('id', selectedSubmission.id);

      if (updateError) {
        console.error('Update error:', updateError);
        throw new Error(`Failed to update submission: ${updateError.message}`);
      }

      // Show appropriate success message
      if (selectedSubmission.revaluation_requested && selectedSubmission.revaluation_status === 'pending') {
        toast.success('Revaluation completed and marks updated successfully');
      } else {
        toast.success('Submission graded successfully');
      }

      setMarkedPaperFile(null);

      await loadData();
    } catch (error: any) {
      console.error('Grading error:', error);
      toast.error(error.message || 'Failed to grade submission');
    } finally {
      setIsGrading(false);
    }
  };

  const updateCriteriaScore = (criterionId: string, score: number) => {
    setCriteriaScores(prev => {
      const existing = prev.find(c => c.criterion_id === criterionId);
      if (existing) {
        return prev.map(c => c.criterion_id === criterionId ? { ...c, score } : c);
      }
      return [...prev, { criterion_id: criterionId, score }];
    });
  };

  const calculateTotalMarks = () => {
    if (criteriaScores.length > 0) {
      return criteriaScores.reduce((sum, c) => sum + (c.score || 0), 0);
    }
    return gradeData.marks;
  };

  // Quiz Answer Display Component
  const QuizAnswersSection = ({ submission }: { submission: Submission }) => {
    if (!assessment || assessment.type !== 'quiz' || !submission.answers) {
      return null;
    }

    const questions = assessment.questions?.questions || [];

    let studentAnswers: QuizAnswer[] = [];
    try {
      if (Array.isArray(submission.answers)) {
        studentAnswers = submission.answers;
      } else if (typeof submission.answers === 'object' && 'answers' in submission.answers) {
        studentAnswers = (submission.answers as any).answers || [];
      }
    } catch (error) {
      console.error('Error parsing answers:', error);
    }

    const getStudentAnswer = (questionId: string) => {
      const answer = studentAnswers.find((a) => a.question_id === questionId);
      return answer?.answer;
    };

    const getAnswerStatus = (question: any, studentAnswer: any) => {
      if (studentAnswer === undefined || studentAnswer === null || studentAnswer === '') {
        return 'unanswered';
      }

      if (question.type === 'mcq' || question.type === 'true-false') {
        const correctIndex = question.correctAnswer;
        const studentIndex = typeof studentAnswer === 'number'
          ? studentAnswer
          : parseInt(studentAnswer);
        return correctIndex === studentIndex ? 'correct' : 'incorrect';
      }

      if (question.type === 'short-answer') {
        const expected = (question.expectedAnswer || '').toLowerCase().trim();
        const provided = (studentAnswer || '').toLowerCase().trim();
        if (!expected) return 'manual';
        return expected === provided ? 'correct' : 'incorrect';
      }

      return 'manual';
    };

    const getOptionLabel = (question: any, index: number | undefined) => {
      if (index === undefined || index === null) {
        return 'No option selected';
      }
      if (question.options && question.options[index]) {
        return question.options[index];
      }
      return `Option ${index + 1}`;
    };

    return (
      <div>
        <h3 className="font-semibold mb-4 text-[#333333] text-lg">Quiz Answers</h3>
        {questions.length === 0 ? (
          <Card className="p-6 text-center bg-gray-50 backdrop-blur-xl border border-gray-200 shadow-xl rounded-2xl">
            <p className="text-[#666666]">No questions found in this quiz</p>
          </Card>
        ) : (
          <div className="space-y-4">
            {questions.map((question, index) => {
              const studentAnswer = getStudentAnswer(question.id);
              const status = getAnswerStatus(question, studentAnswer);

              return (
                <motion.div
                  key={question.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.05 }}
                >
                  <Card className="p-5 bg-gray-50 backdrop-blur-xl border border-gray-200 shadow-xl rounded-2xl hover:shadow-2xl transition-all">
                    <div className="space-y-4">
                      <div className="flex items-start justify-between gap-4">
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-3 flex-wrap">
                            <Badge variant="outline" className="border-[#00843D]/30 text-[#333333]">
                              Question {index + 1}
                            </Badge>
                            <Badge className="bg-gradient-to-r from-[#C2922E] to-[#A07622] text-white">
                              {question.marks} marks
                            </Badge>
                            <Badge className={
                              status === 'correct' ? 'bg-gradient-to-r from-[#00843D] to-[#00662F] text-white' :
                                status === 'incorrect' ? 'bg-gradient-to-r from-[#7E0B0B] to-[#5C0808] text-white' :
                                  status === 'unanswered' ? 'bg-gradient-to-r from-[#C2922E] to-[#A07622] text-gray-800' :
                                    'bg-gradient-to-r from-[#204B62] to-[#122A3B] text-white'
                            }>
                              {status === 'correct' && <CheckCircle2 className="w-3 h-3 mr-1" />}
                              {status === 'incorrect' && <XCircle className="w-3 h-3 mr-1" />}
                              {status === 'unanswered' && <AlertCircle className="w-3 h-3 mr-1" />}
                              {status === 'correct' ? 'Correct' :
                                status === 'incorrect' ? 'Incorrect' :
                                  status === 'unanswered' ? 'No Answer' :
                                    'Needs Review'}
                            </Badge>
                          </div>
                          <p className="font-medium text-[#333333]">{question.question}</p>
                        </div>
                      </div>

                      <div className="pl-4 border-l-2 border-[#204B62] bg-gradient-to-r from-[#204B62]/5 to-transparent p-4 rounded-r-xl">
                        <p className="text-sm font-medium text-[#666666] mb-2">Student's Answer:</p>
                        {studentAnswer === undefined || studentAnswer === null || studentAnswer === '' ? (
                          <div className="flex items-center gap-2 text-[#C2922E]">
                            <AlertCircle className="w-4 h-4" />
                            <span className="italic font-medium">No answer provided</span>
                          </div>
                        ) : (
                          <div>
                            {question.type === 'mcq' || question.type === 'true-false' ? (
                              (() => {
                                const answerIndex = typeof studentAnswer === 'number'
                                  ? studentAnswer
                                  : typeof studentAnswer === 'string' && !isNaN(parseInt(studentAnswer))
                                    ? parseInt(studentAnswer)
                                    : undefined;

                                return (
                                  <p className="font-medium text-[#333333]">
                                    {getOptionLabel(question, answerIndex)}
                                  </p>
                                );
                              })()
                            ) : (
                              <p className="font-medium text-[#333333]">{studentAnswer}</p>
                            )}
                          </div>
                        )}
                      </div>

                      {(question.type === 'mcq' || question.type === 'true-false') && (
                        <div className="pl-4 border-l-2 border-[#00843D] bg-gradient-to-r from-[#00843D]/5 to-transparent p-4 rounded-r-xl">
                          <p className="text-sm font-medium text-[#00843D] mb-2">Correct Answer:</p>
                          <p className="font-medium text-[#00662F]">
                            {getOptionLabel(question, question.correctAnswer)}
                          </p>
                        </div>
                      )}

                      {question.type === 'short-answer' && question.expectedAnswer && (
                        <div className="pl-4 border-l-2 border-[#00843D] bg-gradient-to-r from-[#00843D]/5 to-transparent p-4 rounded-r-xl">
                          <p className="text-sm font-medium text-[#00843D] mb-2">Expected Answer:</p>
                          <p className="font-medium text-[#00662F]">{question.expectedAnswer}</p>
                        </div>
                      )}
                    </div>
                  </Card>
                </motion.div>
              );
            })}
          </div>
        )}
      </div>
    );
  };

  // CORRECT LOCATION: Filter submissions into 3 categories
  const pendingSubmissions = submissions.filter(s =>
    s.status !== 'graded' && !s.revaluation_requested
  );

  const revaluationSubmissions = submissions.filter(s =>
    s.revaluation_requested && s.revaluation_status === 'pending'
  );

  const gradedSubmissions = submissions.filter(s =>
    s.status === 'graded' &&
    (!s.revaluation_requested || s.revaluation_status !== 'pending')
  );

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-6xl max-h-[90vh] overflow-hidden flex flex-col bg-white backdrop-blur-xl border-gray-200">
        <DialogHeader>
          <DialogTitle className="text-2xl font-bold text-[#333333]">View Submissions</DialogTitle>
          <DialogDescription className="text-[#666666]">
            Review and grade student submissions
          </DialogDescription>
        </DialogHeader>

        <div className="flex-1 overflow-hidden flex gap-4">
          {/* Submissions List */}
          <div className="w-1/3 border-r border-white/20 overflow-y-auto pr-4">
            <Tabs defaultValue="pending" className="w-full">
              <TabsList className="grid w-full grid-cols-3 bg-gray-50 backdrop-blur-xl border border-gray-200 shadow-lg rounded-xl p-1">
                <TabsTrigger
                  value="pending"
                  className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-[#00843D] data-[state=active]:to-[#00662F] data-[state=active]:text-white rounded-lg transition-all text-xs"
                >
                  Pending ({pendingSubmissions.length})
                </TabsTrigger>
                <TabsTrigger
                  value="revaluation"
                  className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-[#C2922E] data-[state=active]:to-[#A07622] data-[state=active]:text-white rounded-lg transition-all text-xs"
                >
                  Revaluation ({revaluationSubmissions.length})
                </TabsTrigger>
                <TabsTrigger
                  value="graded"
                  className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-[#00843D] data-[state=active]:to-[#00662F] data-[state=active]:text-white rounded-lg transition-all text-xs"
                >
                  Graded ({gradedSubmissions.length})
                </TabsTrigger>
              </TabsList>

              {/* Pending Tab */}
              <TabsContent value="pending" className="space-y-3 mt-4">
                {pendingSubmissions.length === 0 ? (
                  <div className="text-center text-[#666666] py-8">
                    No pending submissions
                  </div>
                ) : (
                  pendingSubmissions.map(sub => (
                    <motion.div
                      key={sub.id}
                      whileHover={{ y: -2 }}
                      transition={{ duration: 0.2 }}
                    >
                      <Card
                        className={`p-4 cursor-pointer transition-all ${selectedSubmission?.id === sub.id
                          ? 'bg-gradient-to-r from-[#00843D]/20 to-[#00662F]/20 border-2 border-[#00843D] shadow-xl'
                          : 'bg-gray-50 backdrop-blur-xl border border-gray-200 hover:bg-gray-100 shadow-lg'
                          } rounded-xl`}
                        onClick={() => setSelectedSubmission(sub)}
                      >
                        <div className="font-medium text-[#333333]">{sub.student_name}</div>
                        <div className="text-sm text-[#666666] mt-1">
                          {new Date(sub.submitted_at).toLocaleString()}
                        </div>
                        <Badge className="mt-2 bg-gradient-to-r from-[#C2922E] to-[#A07622] text-white">
                          Submitted
                        </Badge>
                      </Card>
                    </motion.div>
                  ))
                )}
              </TabsContent>

              {/* Revaluation Tab */}
              <TabsContent value="revaluation" className="space-y-3 mt-4">
                {revaluationSubmissions.length === 0 ? (
                  <div className="text-center text-[#666666] py-8">
                    No revaluation requests
                  </div>
                ) : (
                  revaluationSubmissions.map(sub => (
                    <motion.div
                      key={sub.id}
                      whileHover={{ y: -2 }}
                      transition={{ duration: 0.2 }}
                    >
                      <Card
                        className={`p-4 cursor-pointer transition-all ${selectedSubmission?.id === sub.id
                          ? 'bg-gradient-to-r from-[#C2922E]/20 to-[#A07622]/20 border-2 border-[#C2922E] shadow-xl'
                          : 'bg-gray-50 backdrop-blur-xl border border-gray-200 hover:bg-gray-100 shadow-lg'
                          } rounded-xl`}
                        onClick={() => setSelectedSubmission(sub)}
                      >
                        <div className="font-medium text-[#333333]">{sub.student_name}</div>
                        <div className="text-sm text-[#666666] mt-1">
                          {sub.marks_obtained} / {sub.assessment_total_marks}
                        </div>
                        <Badge className="mt-2 bg-gradient-to-r from-[#C2922E] to-[#A07622] text-white">
                          <AlertCircle className="w-3 h-3 mr-1" />
                          Revaluation Pending
                        </Badge>
                      </Card>
                    </motion.div>
                  ))
                )}
              </TabsContent>

              {/* Graded Tab */}
              <TabsContent value="graded" className="space-y-3 mt-4">
                {gradedSubmissions.length === 0 ? (
                  <div className="text-center text-[#666666] py-8">
                    No graded submissions
                  </div>
                ) : (
                  gradedSubmissions.map(sub => (
                    <motion.div
                      key={sub.id}
                      whileHover={{ y: -2 }}
                      transition={{ duration: 0.2 }}
                    >
                      <Card
                        className={`p-4 cursor-pointer transition-all ${selectedSubmission?.id === sub.id
                          ? 'bg-gradient-to-r from-[#00843D]/20 to-[#00662F]/20 border-2 border-[#00843D] shadow-xl'
                          : 'bg-gray-50 backdrop-blur-xl border border-gray-200 hover:bg-gray-100 shadow-lg'
                          } rounded-xl`}
                        onClick={() => setSelectedSubmission(sub)}
                      >
                        <div className="flex items-center justify-between">
                          <div className="font-medium text-[#333333]">{sub.student_name}</div>
                          <CheckCircle className="w-5 h-5 text-[#00843D]" />
                        </div>
                        <div className="text-sm text-[#666666] mt-1">
                          {sub.marks_obtained} / {sub.assessment_total_marks}
                        </div>
                      </Card>
                    </motion.div>
                  ))
                )}
              </TabsContent>
            </Tabs>
          </div>

          {/* Submission Details & Grading */}
          <div className="flex-1 overflow-y-auto">
            {selectedSubmission ? (
              <div className="space-y-5">
                <Card className="p-5 bg-gray-50 backdrop-blur-xl border border-gray-200 shadow-xl rounded-2xl">
                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div>
                      <div className="text-[#666666] mb-1">Student</div>
                      <div className="font-medium text-[#333333]">{selectedSubmission.student_name}</div>
                    </div>
                    <div>
                      <div className="text-[#666666] mb-1">Email</div>
                      <div className="font-medium text-[#333333]">{selectedSubmission.student_email}</div>
                    </div>
                    <div>
                      <div className="text-[#666666] mb-1">Submitted At</div>
                      <div className="font-medium text-[#333333]">
                        {new Date(selectedSubmission.submitted_at).toLocaleString()}
                      </div>
                    </div>
                    <div>
                      <div className="text-[#666666] mb-1">Status</div>
                      <div className="font-medium">
                        <Badge
                          className={selectedSubmission.status === "graded"
                            ? "bg-gradient-to-r from-[#00843D] to-[#00662F] text-white"
                            : "bg-gradient-to-r from-[#C2922E] to-[#A07622] text-white"}
                        >
                          {selectedSubmission.status}
                        </Badge>
                      </div>
                    </div>
                  </div>
                </Card>

                {/* Revaluation Request Display */}
                {selectedSubmission.revaluation_requested && selectedSubmission.revaluation_status === 'pending' && (
                  <Card className="p-5 bg-[#C2922E]/5 border-2 border-[#C2922E]/30 shadow-xl rounded-2xl">
                    <div className="flex items-start gap-3">
                      <AlertCircle className="w-6 h-6 text-[#C2922E] flex-shrink-0 mt-1" />
                      <div className="flex-1 space-y-3">
                        <div className="flex items-center justify-between">
                          <h4 className="font-semibold text-[#8B671F] text-lg">Revaluation Requested</h4>
                          <Badge
                            className={
                              selectedSubmission.revaluation_status === 'pending'
                                ? 'bg-gradient-to-r from-[#C2922E] to-[#A07622] text-white'
                                : selectedSubmission.revaluation_status === 'reviewed'
                                  ? 'bg-gradient-to-r from-[#00843D] to-[#00662F] text-white'
                                  : 'bg-gradient-to-r from-[#7E0B0B] to-[#5C0808] text-white'
                            }
                          >
                            {selectedSubmission.revaluation_status}
                          </Badge>
                        </div>
                        <div>
                          <p className="text-sm font-medium text-[#8B671F] mb-1">Student's Reason:</p>
                          <p className="text-sm text-[#8B671F] bg-white/50 p-3 rounded-lg border border-[#C2922E]/20">
                            {selectedSubmission.revaluation_reason}
                          </p>
                        </div>
                        <p className="text-xs text-[#8B671F]">
                          Requested on: {selectedSubmission.revaluation_requested_at
                            ? new Date(selectedSubmission.revaluation_requested_at).toLocaleString()
                            : 'N/A'}
                        </p>
                      </div>
                    </div>
                  </Card>
                )}

                {/* Display Marked Paper if exists */}
                {selectedSubmission.marked_paper_url && (
                  <Card className="p-5 bg-gray-50 backdrop-blur-xl border border-gray-200 shadow-xl rounded-2xl">
                    <h3 className="font-semibold mb-3 text-[#333333] text-lg flex items-center gap-2">
                      <FileText className="w-5 h-5 text-[#870A5A]" />
                      Marked Paper
                    </h3>
                    <a
                      href={selectedSubmission.marked_paper_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-3 p-4 border-2 border-dashed border-[#870A5A]/30 rounded-xl hover:bg-[#870A5A]/5 hover:border-[#870A5A]/50 transition-all group"
                    >
                      <div className="p-3 bg-gradient-to-br from-[#870A5A]/10 to-[#a30d6f]/10 rounded-lg group-hover:from-[#870A5A]/20 group-hover:to-[#a30d6f]/20 transition-all">
                        <FileText className="h-6 w-6 text-[#870A5A]" />
                      </div>
                      <div className="flex-1">
                        <p className="font-medium text-[#870A5A] group-hover:text-[#a30d6f] transition-colors">
                          View Marked Paper
                        </p>
                        <p className="text-xs text-[#666666]">Click to open in new tab</p>
                      </div>
                      <ExternalLink className="h-5 w-5 text-[#00843D] group-hover:translate-x-1 transition-transform" />
                    </a>
                  </Card>
                )}

                {/* Quiz Answers with Questions */}
                {selectedSubmission.answers && assessment?.type === 'quiz' && (
                  <QuizAnswersSection submission={selectedSubmission} />
                )}

                {/* File Submission */}
                {selectedSubmission.file_url && (
                  <div>
                    <h3 className="font-semibold mb-3 text-[#333333] text-lg">Submitted File</h3>
                    <Card className="p-4 bg-gray-50 backdrop-blur-xl border border-gray-200 shadow-xl rounded-2xl">
                      <Button
                        asChild
                        className="bg-gradient-to-r from-[#00843D] to-[#00662F] hover:from-[#00662F] hover:to-[#00843D] text-white shadow-lg"
                      >
                        <a href={selectedSubmission.file_url} target="_blank" rel="noopener noreferrer">
                          <Download className="w-4 h-4 mr-2" />
                          Download File
                        </a>
                      </Button>
                      {selectedSubmission.file_type && (
                        <p className="text-sm text-[#666666] mt-3">
                          File type: {selectedSubmission.file_type}
                        </p>
                      )}
                    </Card>
                  </div>
                )}

                {/* Text Answer */}
                {selectedSubmission.text_answer && (
                  <div>
                    <h3 className="font-semibold mb-3 text-[#333333] text-lg">Text Answer</h3>
                    <Card className="p-5 bg-gray-50 backdrop-blur-xl border border-gray-200 shadow-xl rounded-2xl">
                      <p className="whitespace-pre-wrap text-[#333333]">{selectedSubmission.text_answer}</p>
                    </Card>
                  </div>
                )}

                {/* Recording */}
                {selectedSubmission.recording_url && (
                  <div>
                    <h3 className="font-semibold mb-3 text-[#333333] text-lg">Recording</h3>
                    <Card className="p-5 bg-gray-50 backdrop-blur-xl border border-gray-200 shadow-xl rounded-2xl">
                      <audio controls src={selectedSubmission.recording_url} className="w-full" />
                    </Card>
                  </div>
                )}

                {/* Grading Section */}
                <Card className="p-5 bg-gray-50 backdrop-blur-xl border border-gray-200 shadow-xl rounded-2xl">
                  <h3 className="font-semibold mb-4 text-[#333333] text-lg">Grading</h3>

                  {assessment?.evaluation_criteria && (assessment.evaluation_criteria as any).criteria?.length > 0 ? (
                    <div className="space-y-4 mb-5">
                      {((assessment.evaluation_criteria as any).criteria as any[]).map((criterion: any) => (
                        <div key={criterion.id}>
                          <Label className="text-[#333333] font-medium">{criterion.name || 'Criterion'}</Label>
                          <div className="flex items-center gap-3 mt-2">
                            <Input
                              type="number"
                              min="0"
                              max={criterion.marks}
                              value={criteriaScores.find(c => c.criterion_id === criterion.id)?.score || 0}
                              onChange={(e) => updateCriteriaScore(criterion.id, parseFloat(e.target.value) || 0)}
                              className="bg-gray-50 backdrop-blur-md border-gray-200 focus:border-[#00843D] focus:bg-white transition-all shadow-lg rounded-xl"
                            />
                            <span className="text-sm text-[#666666] font-medium">/ {criterion.marks}</span>
                          </div>
                        </div>
                      ))}
                      <div className="pt-3 border-t border-white/20">
                        <div className="flex justify-between items-center">
                          <span className="font-semibold text-[#333333]">Total Marks:</span>
                          <span className="text-lg font-bold text-[#00843D]">
                            {calculateTotalMarks()} / {selectedSubmission.assessment_total_marks}
                          </span>
                        </div>
                      </div>
                    </div>
                  ) : (
                    <div className="mb-5">
                      <Label className="text-[#333333] font-medium">
                        Marks Obtained (out of {selectedSubmission.assessment_total_marks})
                      </Label>
                      <Input
                        type="number"
                        min="0"
                        max={selectedSubmission.assessment_total_marks}
                        value={gradeData.marks}
                        onChange={(e) => setGradeData({ ...gradeData, marks: parseFloat(e.target.value) || 0 })}
                        className="mt-2 bg-gray-50 backdrop-blur-md border-gray-200 focus:border-[#00843D] focus:bg-white transition-all shadow-lg rounded-xl"
                      />
                    </div>
                  )}

                  <div className="mb-5">
                    <Label className="text-[#333333] font-medium">Feedback</Label>
                    <Textarea
                      value={gradeData.feedback}
                      onChange={(e) => setGradeData({ ...gradeData, feedback: e.target.value })}
                      rows={4}
                      placeholder="Provide feedback to the student..."
                      className="mt-2 bg-gray-50 backdrop-blur-md border-gray-200 focus:border-[#00843D] focus:bg-white transition-all shadow-lg rounded-xl"
                    />
                  </div>

                  {/* Marked Paper Upload */}
                  <div className="mb-5">
                    <Label htmlFor="marked-paper" className="text-[#333333] font-medium flex items-center gap-2">
                      <Upload className="w-4 h-4" />
                      Upload Marked Paper (Optional)
                    </Label>
                    <div className="mt-2 space-y-2">
                      <Input
                        id="marked-paper"
                        type="file"
                        accept=".pdf,.jpg,.jpeg,.png"
                        onChange={(e) => {
                          const file = e.target.files?.[0];
                          if (file) {
                            setMarkedPaperFile(file);
                          }
                        }}
                        className="bg-gray-50 backdrop-blur-md border-gray-200 focus:border-[#00843D] focus:bg-white transition-all shadow-lg rounded-xl"
                      />
                      {markedPaperFile && (
                        <div className="flex items-center gap-2 p-3 bg-gradient-to-r from-green-50 to-emerald-50 border border-green-200 rounded-lg">
                          <FileText className="h-4 w-4 text-[#00843D]" />
                          <span className="text-sm font-medium text-[#00843D]">{markedPaperFile.name}</span>
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => setMarkedPaperFile(null)}
                            className="ml-auto h-6 px-2 text-[#7E0B0B] hover:text-[#5C0808] hover:bg-[#7E0B0B]/5"
                          >
                            <XCircle className="h-4 w-4" />
                          </Button>
                        </div>
                      )}
                      <p className="text-xs text-[#666666]">
                        Upload the corrected exam paper for student review (PDF, JPG, PNG)
                      </p>
                    </div>
                  </div>

                  <Button
                    onClick={handleGrade}
                    disabled={isGrading || loading}
                    className="w-full bg-gradient-to-r from-[#00843D] to-[#00662F] hover:from-[#00662F] hover:to-[#00843D] text-white shadow-lg transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {isGrading ? (
                      <>
                        <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin mr-2" />
                        Grading...
                      </>
                    ) : selectedSubmission.status === 'graded' ? (
                      'Update Grade'
                    ) : (
                      'Submit Grade'
                    )}
                  </Button>
                </Card>
              </div>
            ) : (
              <div className="text-center text-[#666666] py-12">
                Select a submission to view and grade
              </div>
            )}
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
