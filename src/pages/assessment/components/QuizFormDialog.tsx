

import { useState, useEffect } from 'react';
import { Plus, Trash2, HelpCircle } from 'lucide-react';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Checkbox } from '@/components/ui/checkbox';
import { useAssessment } from '../../../hooks/useAssessment';
import { QuizQuestion } from '../../../types/assessment';
import { toast } from 'sonner';
import { supabase } from '../../../lib/supabaseClient';

interface QuizFormDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onSuccess: () => void;
  editMode?: boolean;
  editData?: any;
}

export function QuizFormDialog({ open, onOpenChange, onSuccess, editMode = false, editData = null }: QuizFormDialogProps) {
  const { createQuiz, updateQuiz, loading } = useAssessment();
  const [courses, setCourses] = useState<any[]>([]);
  const [batches, setBatches] = useState<any[]>([]);
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    course_id: '',
    batch_id: '',
    total_marks: 0,
    duration_minutes: 30,
    due_date: '',
    instructions: '',
  });
  const [questions, setQuestions] = useState<QuizQuestion[]>([
    {
      id: crypto.randomUUID(),
      type: 'mcq',
      question: '',
      marks: 1,
      options: ['', '', '', ''],
      correctAnswer: 0,
    },
  ]);

  // Load edit data when in edit mode
  useEffect(() => {
    if (open && editMode && editData) {
      // Fetch full assessment details
      fetchAssessmentDetails(editData.id);
    } else if (open && !editMode) {
      resetForm();
    }
  }, [open, editMode, editData]);

  const fetchAssessmentDetails = async (id: string) => {
    try {
      const { data, error } = await supabase
        .from('assessments')
        .select('*')
        .eq('id', id)
        .single();

      if (error) throw error;

      // Populate form with existing data
      setFormData({
        title: data.title || '',
        description: data.description || '',
        course_id: data.course_id || '',
        batch_id: data.batch_id || '',
        total_marks: data.total_marks || 0,
        duration_minutes: data.duration_minutes || 30,
        due_date: data.due_date ? new Date(data.due_date).toISOString().slice(0, 16) : '',
        instructions: data.instructions || '',
      });

      // Load questions if they exist
      if (data.questions && data.questions.questions) {
        setQuestions(data.questions.questions);
      }
    } catch (error) {
      toast.error('Failed to load assessment details');
      console.error(error);
    }
  };

  useEffect(() => {
    if (open) {
      loadCourses();
    }
  }, [open]);

  useEffect(() => {
    if (formData.course_id) {
      loadBatches(formData.course_id);
    }
  }, [formData.course_id]);

  useEffect(() => {
    const total = questions.reduce((sum, q) => sum + q.marks, 0);
    setFormData((prev) => ({ ...prev, total_marks: total }));
  }, [questions]);

  const loadCourses = async () => {
    const { data } = await supabase.from('courses').select('id, title').eq('status', 'published');
    setCourses(data || []);
  };

  const loadBatches = async (courseId: string) => {
    const { data } = await supabase
      .from('batches')
      .select('id, name')
      .eq('course_id', courseId)
      .in('status', ['upcoming', 'active']);
    setBatches(data || []);
  };

  const addQuestion = () => {
    setQuestions([
      ...questions,
      {
        id: crypto.randomUUID(),
        type: 'mcq',
        question: '',
        marks: 1,
        options: ['', '', '', ''],
        correctAnswer: 0,
      },
    ]);
  };

  const removeQuestion = (id: string) => {
    setQuestions(questions.filter((q) => q.id !== id));
  };

  const updateQuestion = (id: string, updates: Partial<QuizQuestion>) => {
    setQuestions(questions.map((q) => (q.id === id ? { ...q, ...updates } : q)));
  };

  const updateOption = (questionId: string, optionIndex: number, value: string) => {
    setQuestions(
      questions.map((q) => {
        if (q.id === questionId && q.options) {
          const newOptions = [...q.options];
          newOptions[optionIndex] = value;
          return { ...q, options: newOptions };
        }
        return q;
      })
    );
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.course_id || !formData.batch_id) {
      toast.error('Please select course and batch');
      return;
    }

    if (questions.some((q) => !q.question)) {
      toast.error('All questions must have content');
      return;
    }

    try {
      if (editMode && editData) {
        await updateQuiz(editData.id, {
          ...formData,
          questions,
        });
        toast.success('Quiz updated successfully');
      } else {
        await createQuiz({
          ...formData,
          questions,
        });
        toast.success('Quiz created successfully');
      }

      onOpenChange(false);
      onSuccess();
      resetForm();
    } catch (error) {
      toast.error(editMode ? 'Failed to update quiz' : 'Failed to create quiz');
    }
  };

  const resetForm = () => {
    setFormData({
      title: '',
      description: '',
      course_id: '',
      batch_id: '',
      total_marks: 0,
      duration_minutes: 30,
      due_date: '',
      instructions: '',
    });
    setQuestions([
      {
        id: crypto.randomUUID(),
        type: 'mcq',
        question: '',
        marks: 1,
        options: ['', '', '', ''],
        correctAnswer: 0,
      },
    ]);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto bg-white">
        <DialogHeader>
          <DialogTitle className="text-2xl font-bold text-[#333333]">
            {editMode ? 'Edit Quiz' : 'Create Quiz'}
          </DialogTitle>
          <DialogDescription className="text-[#666666]">
            {editMode ? 'Update your quiz details and questions' : 'Create an automatically graded quiz with multiple choice and true/false questions'}
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-6 mt-4">
          {/* Basic Information */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-[#333333]">Basic Information</h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="title" className="text-[#333333]">
                  Quiz Title <span className="text-[#7E0B0B]">*</span>
                </Label>
                <Input
                  id="title"
                  value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  required
                  className="bg-gray-50 border-gray-200"
                  placeholder="e.g., Chapter 1 Quiz"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="duration" className="text-[#333333]">
                  Duration (minutes) <span className="text-[#7E0B0B]">*</span>
                </Label>
                <Input
                  id="duration"
                  type="number"
                  min="1"
                  value={formData.duration_minutes}
                  onChange={(e) =>
                    setFormData({ ...formData, duration_minutes: parseInt(e.target.value) })
                  }
                  required
                  className="bg-gray-50 border-gray-200"
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="description" className="text-[#333333]">
                Description
              </Label>
              <Textarea
                id="description"
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                rows={2}
                className="bg-gray-50 border-gray-200"
                placeholder="Brief description of the quiz..."
              />
            </div>
          </div>

          {/* Course & Batch Selection */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-[#333333]">Course & Batch</h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="course" className="text-[#333333]">
                  Course <span className="text-[#7E0B0B]">*</span>
                </Label>
                <Select
                  value={formData.course_id}
                  onValueChange={(value: string) =>
                    setFormData({ ...formData, course_id: value, batch_id: '' })
                  }
                >
                  <SelectTrigger className="bg-gray-50 border-gray-200">
                    <SelectValue placeholder="Select course" />
                  </SelectTrigger>
                  <SelectContent>
                    {courses.map((course) => (
                      <SelectItem key={course.id} value={course.id}>
                        {course.title}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="batch" className="text-[#333333]">
                  Batch <span className="text-[#7E0B0B]">*</span>
                </Label>
                <Select
                  value={formData.batch_id}
                  onValueChange={(value: string) => setFormData({ ...formData, batch_id: value })}
                  disabled={!formData.course_id}
                >
                  <SelectTrigger className="bg-gray-50 border-gray-200">
                    <SelectValue placeholder="Select batch" />
                  </SelectTrigger>
                  <SelectContent>
                    {batches.map((batch) => (
                      <SelectItem key={batch.id} value={batch.id}>
                        {batch.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>
          </div>

          {/* Schedule */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-[#333333]">Schedule & Grading</h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="due_date" className="text-[#333333]">
                  Due Date <span className="text-[#7E0B0B]">*</span>
                </Label>
                <Input
                  id="due_date"
                  type="datetime-local"
                  value={formData.due_date}
                  onChange={(e) => setFormData({ ...formData, due_date: e.target.value })}
                  required
                  className="bg-gray-50 border-gray-200"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="total_marks" className="text-[#333333]">
                  Total Marks (Auto-calculated)
                </Label>
                <Input
                  id="total_marks"
                  type="number"
                  value={formData.total_marks}
                  disabled
                  className="bg-gray-50 border-gray-200"
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="instructions" className="text-[#333333]">
                Instructions
              </Label>
              <Textarea
                id="instructions"
                value={formData.instructions}
                onChange={(e) => setFormData({ ...formData, instructions: e.target.value })}
                rows={2}
                className="bg-gray-50 border-gray-200"
                placeholder="Special instructions for students..."
              />
            </div>
          </div>

          {/* Questions Section */}
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-semibold text-[#333333] flex items-center gap-2">
                <HelpCircle className="h-5 w-5 text-[#00843D]" />
                Questions
              </h3>
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={addQuestion}
                className="border-[#00843D]/30 text-[#00843D] hover:bg-[#00843D]/10"
              >
                <Plus className="h-4 w-4 mr-1" />
                Add Question
              </Button>
            </div>

            <div className="space-y-4 max-h-[500px] overflow-y-auto p-4 bg-gray-50 rounded-xl border border-gray-200">
              {questions.map((question, index) => (
                <Card
                  key={question.id}
                  className="p-5 bg-white border border-gray-200 shadow-sm"
                >
                  <div className="flex items-center justify-between mb-4">
                    <Badge className="bg-[#00843D]/10 text-[#00843D] border-[#00843D]/20">
                      Question {index + 1}
                    </Badge>
                    <Button
                      type="button"
                      variant="ghost"
                      size="sm"
                      onClick={() => removeQuestion(question.id)}
                      disabled={questions.length === 1}
                      className="text-[#7E0B0B] hover:bg-[#7E0B0B]/10"
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>

                  <div className="space-y-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label className="text-[#333333]">Type</Label>
                        <Select
                          value={question.type}
                          onValueChange={(value: any) =>
                            updateQuestion(question.id, {
                              type: value,
                              options: value === 'true-false' ? ['True', 'False'] : ['', '', '', ''],
                            })
                          }
                        >
                          <SelectTrigger className="bg-gray-50 border-gray-200">
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="mcq">Multiple Choice</SelectItem>
                            <SelectItem value="true-false">True/False</SelectItem>
                            <SelectItem value="short-answer">Short Answer</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>

                      <div className="space-y-2">
                        <Label className="text-[#333333]">Marks</Label>
                        <Input
                          type="number"
                          min="1"
                          value={question.marks}
                          onChange={(e) =>
                            updateQuestion(question.id, { marks: parseInt(e.target.value) || 1 })
                          }
                          className="bg-gray-50 border-gray-200"
                        />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label className="text-[#333333]">
                        Question Text <span className="text-[#7E0B0B]">*</span>
                      </Label>
                      <Textarea
                        value={question.question}
                        onChange={(e) => updateQuestion(question.id, { question: e.target.value })}
                        required
                        rows={2}
                        className="bg-gray-50 border-gray-200"
                        placeholder="Enter your question here..."
                      />
                    </div>

                    {(question.type === 'mcq' || question.type === 'true-false') &&
                      question.options && (
                        <div className="space-y-2">
                          <Label className="text-[#333333]">Options</Label>
                          <div className="space-y-2">
                            {question.options.map((option, optIndex) => (
                              <div key={optIndex} className="flex items-center gap-2">
                                <Checkbox
                                  id={`correct-${question.id}-${optIndex}`}
                                  checked={question.correctAnswer === optIndex}
                                  onCheckedChange={() =>
                                    updateQuestion(question.id, { correctAnswer: optIndex })
                                  }
                                />
                                <Input
                                  value={option}
                                  onChange={(e) => updateOption(question.id, optIndex, e.target.value)}
                                  placeholder={`Option ${optIndex + 1}`}
                                  disabled={question.type === 'true-false'}
                                  className="bg-gray-50 border-gray-200 flex-1"
                                />
                              </div>
                            ))}
                          </div>
                        </div>
                      )}

                    {question.type === 'short-answer' && (
                      <div className="space-y-2">
                        <Label className="text-[#333333]">Expected Answer (for auto-grading)</Label>
                        <Input
                          value={question.expectedAnswer || ''}
                          onChange={(e) =>
                            updateQuestion(question.id, { expectedAnswer: e.target.value })
                          }
                          placeholder="Enter expected answer"
                          className="bg-gray-50 border-gray-200"
                        />
                      </div>
                    )}
                  </div>
                </Card>
              ))}
            </div>
          </div>

          {/* Actions */}
          <div className="flex justify-end gap-3 pt-4 border-t border-white/30">
            <Button
              type="button"
              variant="outline"
              onClick={() => onOpenChange(false)}
              disabled={loading}
              className="border-white/30 bg-white/40 hover:bg-white/60"
            >
              Cancel
            </Button>
            <Button
              type="submit"
              disabled={loading}
              className="bg-gradient-to-r from-[#00843D] to-[#00662F] hover:from-[#00662F] hover:to-[#00843D] text-white shadow-lg"
            >
              {loading ? (editMode ? 'Updating...' : 'Creating...') : (editMode ? 'Update Quiz' : 'Create Quiz')}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}