
import { useState, useEffect } from 'react';
import { Upload, X, FileText, CheckSquare, ClipboardList, Mic } from 'lucide-react';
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
import { Badge } from '@/components/ui/badge';
import { Card } from '@/components/ui/card';
import { useAssessment } from '../../../hooks/useAssessment';
import { toast } from 'sonner';
import { supabase } from '../../../lib/supabaseClient';

// ==================== EXAM FORM DIALOG ====================
export function ExamFormDialog({ open, onOpenChange, onSuccess, editMode = false, editData = null }: any) {
  const { createExam, updateExam, loading } = useAssessment();
  const [courses, setCourses] = useState<any[]>([]);
  const [batches, setBatches] = useState<any[]>([]);
  const [examFile, setExamFile] = useState<File | null>(null);

  const [formData, setFormData] = useState({
    title: '',
    description: '',
    course_id: '',
    batch_id: '',
    total_marks: 100,
    duration_minutes: 120,
    due_date: '',
    instructions: '',
    exam_file_url: '',
  });

  // Load edit data when in edit mode
  useEffect(() => {
    if (open && editMode && editData) {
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

      setFormData({
        title: data.title || '',
        description: data.description || '',
        course_id: data.course_id || '',
        batch_id: data.batch_id || '',
        total_marks: data.total_marks || 100,
        duration_minutes: data.duration_minutes || 120,
        due_date: data.due_date ? new Date(data.due_date).toISOString().slice(0, 16) : '',
        instructions: data.instructions || '',
        exam_file_url: data.exam_file_url || '',
      });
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

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.course_id || !formData.batch_id) {
      toast.error('Please select course and batch');
      return;
    }

    try {
      if (editMode && editData) {
        await updateExam(editData.id, {
          ...formData,
          exam_file: examFile || undefined,
        });
        toast.success('Exam updated successfully');
      } else {
        await createExam({
          ...formData,
          exam_file: examFile || undefined,
        });
        toast.success('Exam created successfully');
      }

      onOpenChange(false);
      onSuccess();
      resetForm();
    } catch (error) {
      toast.error(editMode ? 'Failed to update exam' : 'Failed to create exam');
    }
  };

  const resetForm = () => {
    setFormData({
      title: '',
      description: '',
      course_id: '',
      batch_id: '',
      total_marks: 100,
      duration_minutes: 120,
      due_date: '',
      instructions: '',
      exam_file_url: '',
    });
    setExamFile(null);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto bg-white">
        <DialogHeader>
          <DialogTitle className="text-2xl font-bold text-[#333333]">
            {editMode ? 'Edit Exam' : 'Create Exam'}
          </DialogTitle>
          <DialogDescription className="text-[#666666]">
            {editMode ? 'Update exam details' : 'Create a manual exam with descriptive questions'}
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-6 mt-4">
          {/* Basic Information */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-[#333333]">Basic Information</h3>

            <div className="space-y-2">
              <Label htmlFor="exam-title" className="text-[#333333]">
                Exam Title <span className="text-red-500">*</span>
              </Label>
              <Input
                id="exam-title"
                value={formData.title}
                onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                required
                className="bg-gray-50 border-gray-200"
                placeholder="e.g., Mid-Term Examination"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="exam-description" className="text-[#333333]">
                Description
              </Label>
              <Textarea
                id="exam-description"
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                rows={2}
                className="bg-gray-50 border-gray-200"
                placeholder="Brief description of the exam..."
              />
            </div>
          </div>

          {/* Course & Batch Selection */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-[#333333]">Course & Batch</h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="exam-course" className="text-[#333333]">
                  Course <span className="text-red-500">*</span>
                </Label>
                <Select
                  value={formData.course_id}
                  onValueChange={(value: string) =>
                    setFormData({ ...formData, course_id: value, batch_id: '' })
                  }
                >
                  <SelectTrigger className="bg-white/60 border-white/30">
                    <SelectValue placeholder="Select course" />
                  </SelectTrigger>
                  <SelectContent>
                    {courses.map((c) => (
                      <SelectItem key={c.id} value={c.id}>
                        {c.title}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="exam-batch" className="text-[#333333]">
                  Batch <span className="text-red-500">*</span>
                </Label>
                <Select
                  value={formData.batch_id}
                  onValueChange={(value: string) => setFormData({ ...formData, batch_id: value })}
                  disabled={!formData.course_id}
                >
                  <SelectTrigger className="bg-white/60 border-white/30">
                    <SelectValue placeholder="Select batch" />
                  </SelectTrigger>
                  <SelectContent>
                    {batches.map((b) => (
                      <SelectItem key={b.id} value={b.id}>
                        {b.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>
          </div>

          {/* Exam Details */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-[#333333]">Exam Details</h3>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="space-y-2">
                <Label htmlFor="exam-marks" className="text-[#333333]">
                  Total Marks <span className="text-red-500">*</span>
                </Label>
                <Input
                  id="exam-marks"
                  type="number"
                  min="1"
                  value={formData.total_marks}
                  onChange={(e) =>
                    setFormData({ ...formData, total_marks: parseInt(e.target.value) })
                  }
                  required
                  className="bg-gray-50 border-gray-200"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="exam-duration" className="text-[#333333]">
                  Duration (minutes) <span className="text-red-500">*</span>
                </Label>
                <Input
                  id="exam-duration"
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

              <div className="space-y-2">
                <Label htmlFor="exam-due" className="text-[#333333]">
                  Due Date <span className="text-red-500">*</span>
                </Label>
                <Input
                  id="exam-due"
                  type="datetime-local"
                  value={formData.due_date}
                  onChange={(e) => setFormData({ ...formData, due_date: e.target.value })}
                  required
                  className="bg-gray-50 border-gray-200"
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="exam-instructions" className="text-[#333333]">
                Instructions
              </Label>
              <Textarea
                id="exam-instructions"
                value={formData.instructions}
                onChange={(e) => setFormData({ ...formData, instructions: e.target.value })}
                rows={2}
                className="bg-gray-50 border-gray-200"
                placeholder="Special instructions for students..."
              />
            </div>
          </div>

          {/* File Upload */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-[#333333] flex items-center gap-2">
              <Upload className="h-5 w-5 text-[#00843D]" />
              Upload Exam Paper
            </h3>

            <div className="space-y-2">
              <Label htmlFor="exam-file" className="text-[#333333]">
                Exam Paper (Optional - PDF, DOC, DOCX)
              </Label>
              {formData.exam_file_url && !examFile && (
                <div className="mb-2">
                  <Badge className="bg-[#00843D]/10 text-[#00843D]">
                    Current file attached
                  </Badge>
                </div>
              )}
              <div className="relative">
                <Input
                  id="exam-file"
                  type="file"
                  accept=".pdf,.doc,.docx"
                  onChange={(e) => setExamFile(e.target.files?.[0] || null)}
                  className="bg-gray-50 border-gray-200"
                />
                {examFile && (
                  <Badge className="mt-2 bg-[#00843D]/10 text-[#00843D] border-[#00843D]/20">
                    {examFile.name}
                  </Badge>
                )}
              </div>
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
              {loading ? (editMode ? 'Updating...' : 'Creating...') : (editMode ? 'Update Exam' : 'Create Exam')}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}

// ==================== ASSIGNMENT FORM DIALOG ====================
export function AssignmentFormDialog({ open, onOpenChange, onSuccess, editMode = false, editData = null }: any) {
  const { createAssignment, updateAssignment, loading } = useAssessment();
  const [courses, setCourses] = useState<any[]>([]);
  const [batches, setBatches] = useState<any[]>([]);
  const [selectedFormats, setSelectedFormats] = useState<string[]>(['pdf']);

  const [formData, setFormData] = useState({
    title: '',
    description: '',
    course_id: '',
    batch_id: '',
    total_marks: 50,
    due_date: '',
    instructions: '',
  });

  // Load edit data when in edit mode
  useEffect(() => {
    if (open && editMode && editData) {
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

      setFormData({
        title: data.title || '',
        description: data.description || '',
        course_id: data.course_id || '',
        batch_id: data.batch_id || '',
        total_marks: data.total_marks || 50,
        due_date: data.due_date ? new Date(data.due_date).toISOString().slice(0, 16) : '',
        instructions: data.instructions || '',
      });

      if (data.allowed_formats) {
        setSelectedFormats(data.allowed_formats);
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

  const toggleFormat = (format: string) => {
    setSelectedFormats((prev) =>
      prev.includes(format) ? prev.filter((f) => f !== format) : [...prev, format]
    );
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.course_id || !formData.batch_id) {
      toast.error('Please select course and batch');
      return;
    }

    if (selectedFormats.length === 0) {
      toast.error('Please select at least one file format');
      return;
    }

    try {
      if (editMode && editData) {
        await updateAssignment(editData.id, {
          ...formData,
          allowed_formats: selectedFormats,
        });
        toast.success('Assignment updated successfully');
      } else {
        await createAssignment({
          ...formData,
          allowed_formats: selectedFormats,
        });
        toast.success('Assignment created successfully');
      }

      onOpenChange(false);
      onSuccess();
      resetForm();
    } catch (error) {
      toast.error(editMode ? 'Failed to update assignment' : 'Failed to create assignment');
    }
  };

  const resetForm = () => {
    setFormData({
      title: '',
      description: '',
      course_id: '',
      batch_id: '',
      total_marks: 50,
      due_date: '',
      instructions: '',
    });
    setSelectedFormats(['pdf']);
  };

  const formats = ['pdf', 'doc', 'docx', 'jpg', 'png', 'txt'];

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto bg-white">
        <DialogHeader>
          <DialogTitle className="text-2xl font-bold text-[#333333]">
            {editMode ? 'Edit Assignment' : 'Create Assignment'}
          </DialogTitle>
          <DialogDescription className="text-[#666666]">
            {editMode ? 'Update assignment details' : 'Create an assignment for essay writing or research tasks'}
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-6 mt-4">
          {/* Basic Information */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-[#333333]">Basic Information</h3>

            <div className="space-y-2">
              <Label htmlFor="assignment-title" className="text-[#333333]">
                Assignment Title <span className="text-red-500">*</span>
              </Label>
              <Input
                id="assignment-title"
                value={formData.title}
                onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                required
                className="bg-gray-50 border-gray-200"
                placeholder="e.g., Research Paper on Islamic History"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="assignment-description" className="text-[#333333]">
                Description <span className="text-red-500">*</span>
              </Label>
              <Textarea
                id="assignment-description"
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                rows={3}
                required
                className="bg-gray-50 border-gray-200"
                placeholder="Detailed description of the assignment..."
              />
            </div>
          </div>

          {/* Course & Batch Selection */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-[#333333]">Course & Batch</h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="assignment-course" className="text-[#333333]">
                  Course <span className="text-red-500">*</span>
                </Label>
                <Select
                  value={formData.course_id}
                  onValueChange={(value: string) =>
                    setFormData({ ...formData, course_id: value, batch_id: '' })
                  }
                >
                  <SelectTrigger className="bg-white/60 border-white/30">
                    <SelectValue placeholder="Select course" />
                  </SelectTrigger>
                  <SelectContent>
                    {courses.map((c) => (
                      <SelectItem key={c.id} value={c.id}>
                        {c.title}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="assignment-batch" className="text-[#333333]">
                  Batch <span className="text-red-500">*</span>
                </Label>
                <Select
                  value={formData.batch_id}
                  onValueChange={(value: string) => setFormData({ ...formData, batch_id: value })}
                  disabled={!formData.course_id}
                >
                  <SelectTrigger className="bg-white/60 border-white/30">
                    <SelectValue placeholder="Select batch" />
                  </SelectTrigger>
                  <SelectContent>
                    {batches.map((b) => (
                      <SelectItem key={b.id} value={b.id}>
                        {b.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>
          </div>

          {/* Grading & Schedule */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-[#333333]">Grading & Schedule</h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="assignment-marks" className="text-[#333333]">
                  Total Marks <span className="text-red-500">*</span>
                </Label>
                <Input
                  id="assignment-marks"
                  type="number"
                  min="1"
                  value={formData.total_marks}
                  onChange={(e) =>
                    setFormData({ ...formData, total_marks: parseInt(e.target.value) })
                  }
                  required
                  className="bg-gray-50 border-gray-200"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="assignment-due" className="text-[#333333]">
                  Due Date <span className="text-red-500">*</span>
                </Label>
                <Input
                  id="assignment-due"
                  type="datetime-local"
                  value={formData.due_date}
                  onChange={(e) => setFormData({ ...formData, due_date: e.target.value })}
                  required
                  className="bg-gray-50 border-gray-200"
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="assignment-instructions" className="text-[#333333]">
                Instructions
              </Label>
              <Textarea
                id="assignment-instructions"
                value={formData.instructions}
                onChange={(e) => setFormData({ ...formData, instructions: e.target.value })}
                rows={2}
                className="bg-gray-50 border-gray-200"
                placeholder="Special instructions for students..."
              />
            </div>
          </div>

          {/* File Format Selection */}
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-semibold text-[#333333] flex items-center gap-2">
                <FileText className="h-5 w-5 text-[#00843D]" />
                Allowed File Formats
              </h3>
              <Badge className="bg-[#00843D]/10 text-[#00843D] border-[#00843D]/20">
                {selectedFormats.length} Selected
              </Badge>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-3 gap-3 p-4 bg-white/40 backdrop-blur-sm rounded-xl border border-white/30">
              {formats.map((format) => {
                const isSelected = selectedFormats.includes(format);

                return (
                  <div
                    key={format}
                    className={`flex items-center space-x-3 p-3 rounded-lg border-2 transition-all duration-200 cursor-pointer ${isSelected
                      ? 'border-[#00843D] bg-[#00843D]/5'
                      : 'border-gray-200 bg-gray-50 hover:border-[#00843D]/50 hover:shadow-md'
                      }`}
                    onClick={() => toggleFormat(format)}
                  >
                    <CheckSquare
                      className={`h-4 w-4 ${isSelected ? 'text-[#00843D]' : 'text-gray-400'}`}
                    />
                    <span className="text-sm font-medium text-[#333333]">
                      {format.toUpperCase()}
                    </span>
                  </div>
                );
              })}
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
              {loading ? (editMode ? 'Updating...' : 'Creating...') : (editMode ? 'Update Assignment' : 'Create Assignment')}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
// ==================== RECITATION FORM DIALOG WITH EDIT ====================
export function RecitationFormDialog({ open, onOpenChange, onSuccess, editMode = false, editData = null }: any) {
  const { createRecitation, updateRecitation, loading } = useAssessment();
  const [courses, setCourses] = useState<any[]>([]);
  const [batches, setBatches] = useState<any[]>([]);
  const [criteria, setCriteria] = useState([
    { id: crypto.randomUUID(), name: 'Makharij', description: 'Pronunciation accuracy', marks: 20 },
    { id: crypto.randomUUID(), name: 'Tajweed Rules', description: 'Application of tajweed', marks: 20 },
    { id: crypto.randomUUID(), name: 'Fluency', description: 'Reading fluency', marks: 10 },
  ]);

  const [formData, setFormData] = useState({
    title: '',
    description: '',
    course_id: '',
    batch_id: '',
    due_date: '',
    instructions: '',
  });

  useEffect(() => {
    if (open && editMode && editData) {
      fetchAssessmentDetails(editData.id);
    } else if (open && !editMode) {
      resetForm();
    }
  }, [open, editMode, editData]);

  const fetchAssessmentDetails = async (id: string) => {
    try {
      const { data, error } = await supabase.from('assessments').select('*').eq('id', id).single();
      if (error) throw error;

      setFormData({
        title: data.title || '',
        description: data.description || '',
        course_id: data.course_id || '',
        batch_id: data.batch_id || '',
        due_date: data.due_date ? new Date(data.due_date).toISOString().slice(0, 16) : '',
        instructions: data.instructions || '',
      });

      if (data.evaluation_criteria && data.evaluation_criteria.criteria) {
        setCriteria(data.evaluation_criteria.criteria);
      }
    } catch (error) {
      toast.error('Failed to load assessment details');
    }
  };

  useEffect(() => { if (open) loadCourses(); }, [open]);
  useEffect(() => { if (formData.course_id) loadBatches(formData.course_id); }, [formData.course_id]);

  const loadCourses = async () => {
    const { data } = await supabase.from('courses').select('id, title').eq('status', 'published');
    setCourses(data || []);
  };

  const loadBatches = async (courseId: string) => {
    const { data } = await supabase.from('batches').select('id, name').eq('course_id', courseId).in('status', ['upcoming', 'active']);
    setBatches(data || []);
  };

  const totalMarks = criteria.reduce((sum, c) => sum + c.marks, 0);

  const addCriterion = () => {
    setCriteria([...criteria, { id: crypto.randomUUID(), name: '', description: '', marks: 10 }]);
  };

  const removeCriterion = (id: string) => {
    setCriteria(criteria.filter((c) => c.id !== id));
  };

  const updateCriterion = (id: string, field: string, value: any) => {
    setCriteria(criteria.map((c) => (c.id === id ? { ...c, [field]: value } : c)));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.course_id || !formData.batch_id) {
      toast.error('Please select course and batch');
      return;
    }

    if (criteria.some((c) => !c.name)) {
      toast.error('All criteria must have a name');
      return;
    }

    try {
      if (editMode && editData) {
        await updateRecitation(editData.id, { ...formData, total_marks: totalMarks, criteria });
        toast.success('Recitation evaluation updated successfully');
      } else {
        await createRecitation({ ...formData, total_marks: totalMarks, criteria });
        toast.success('Recitation evaluation created successfully');
      }
      onOpenChange(false);
      onSuccess();
      resetForm();
    } catch (error) {
      toast.error(editMode ? 'Failed to update recitation evaluation' : 'Failed to create recitation evaluation');
    }
  };

  const resetForm = () => {
    setFormData({ title: '', description: '', course_id: '', batch_id: '', due_date: '', instructions: '' });
    setCriteria([
      { id: crypto.randomUUID(), name: 'Makharij', description: 'Pronunciation accuracy', marks: 20 },
      { id: crypto.randomUUID(), name: 'Tajweed Rules', description: 'Application of tajweed', marks: 20 },
      { id: crypto.randomUUID(), name: 'Fluency', description: 'Reading fluency', marks: 10 },
    ]);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto bg-white">
        <DialogHeader>
          <DialogTitle className="text-2xl font-bold text-[#333333]">{editMode ? 'Edit Recitation Evaluation' : 'Create Recitation Evaluation'}</DialogTitle>
          <DialogDescription className="text-[#666666]">{editMode ? 'Update evaluation criteria' : 'Create evaluation criteria for Quran recitation or language pronunciation'}</DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-6 mt-4">
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-[#333333]">Basic Information</h3>
            <div className="space-y-2">
              <Label className="text-[#333333]">Evaluation Title <span className="text-red-500">*</span></Label>
              <Input value={formData.title} onChange={(e) => setFormData({ ...formData, title: e.target.value })} required className="bg-white/60 border-white/30" placeholder="e.g., Surah Al-Fatiha Recitation" />
            </div>
            <div className="space-y-2">
              <Label className="text-[#333333]">Description</Label>
              <Textarea value={formData.description} onChange={(e) => setFormData({ ...formData, description: e.target.value })} rows={2} className="bg-white/60 border-white/30" />
            </div>
          </div>

          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-[#333333]">Course & Batch</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label className="text-[#333333]">Course <span className="text-red-500">*</span></Label>
                <Select value={formData.course_id} onValueChange={(value: string) => setFormData({ ...formData, course_id: value, batch_id: '' })}>
                  <SelectTrigger className="bg-gray-50 border-gray-200"><SelectValue placeholder="Select course" /></SelectTrigger>
                  <SelectContent>{courses.map((c) => (<SelectItem key={c.id} value={c.id}>{c.title}</SelectItem>))}</SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label className="text-[#333333]">Batch <span className="text-red-500">*</span></Label>
                <Select value={formData.batch_id} onValueChange={(value: string) => setFormData({ ...formData, batch_id: value })} disabled={!formData.course_id}>
                  <SelectTrigger className="bg-gray-50 border-gray-200"><SelectValue placeholder="Select batch" /></SelectTrigger>
                  <SelectContent>{batches.map((b) => (<SelectItem key={b.id} value={b.id}>{b.name}</SelectItem>))}</SelectContent>
                </Select>
              </div>
            </div>
          </div>

          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-[#333333]">Schedule</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label className="text-[#333333]">Due Date <span className="text-red-500">*</span></Label>
                <Input type="datetime-local" value={formData.due_date} onChange={(e) => setFormData({ ...formData, due_date: e.target.value })} required className="bg-white/60 border-white/30" />
              </div>
              <div className="space-y-2">
                <Label className="text-[#333333]">Total Marks (Auto-calculated)</Label>
                <Input type="number" value={totalMarks} disabled className="bg-white/60 border-white/30" />
              </div>
            </div>
            <div className="space-y-2">
              <Label className="text-[#333333]">Instructions</Label>
              <Textarea value={formData.instructions} onChange={(e) => setFormData({ ...formData, instructions: e.target.value })} rows={2} className="bg-white/60 border-white/30" />
            </div>
          </div>

          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-semibold text-[#333333] flex items-center gap-2"><Mic className="h-5 w-5 text-[#00843D]" />Evaluation Criteria</h3>
              <Button type="button" variant="outline" size="sm" onClick={addCriterion} className="border-[#00843D]/30 text-[#00843D] hover:bg-[#00843D]/10">
                <X className="h-4 w-4 mr-1 rotate-45" />Add Criterion
              </Button>
            </div>

            <div className="space-y-3 max-h-[400px] overflow-y-auto p-4 bg-gray-50 rounded-xl border border-gray-200">
              {criteria.map((criterion, index) => (
                <Card key={criterion.id} className="p-4 bg-white border border-gray-200 shadow-sm">
                  <div className="flex items-start gap-3">
                    <Badge className="bg-[#00843D]/10 text-[#00843D] border-[#00843D]/20 mt-1">{index + 1}</Badge>
                    <div className="flex-1 space-y-3">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                        <Input placeholder="Criterion name *" value={criterion.name} onChange={(e) => updateCriterion(criterion.id, 'name', e.target.value)} required className="bg-gray-50 border-gray-200" />
                        <Input type="number" placeholder="Marks" value={criterion.marks} onChange={(e) => updateCriterion(criterion.id, 'marks', parseInt(e.target.value) || 0)} required className="bg-gray-50 border-gray-200" />
                      </div>
                      <Input placeholder="Description" value={criterion.description} onChange={(e) => updateCriterion(criterion.id, 'description', e.target.value)} className="bg-gray-50 border-gray-200" />
                    </div>
                    <Button type="button" variant="ghost" size="icon" onClick={() => removeCriterion(criterion.id)} disabled={criteria.length === 1} className="text-red-500 hover:bg-red-50 mt-1">
                      <X className="h-4 w-4" />
                    </Button>
                  </div>
                </Card>
              ))}
            </div>
          </div>

          <div className="flex justify-end gap-3 pt-4 border-t border-white/30">
            <Button type="button" variant="outline" onClick={() => onOpenChange(false)} disabled={loading} className="border-white/30 bg-white/40 hover:bg-white/60">Cancel</Button>
            <Button type="submit" disabled={loading} className="bg-gradient-to-r from-[#870A5A] to-[#a30d6f] hover:from-[#a30d6f] hover:to-[#870A5A] text-white shadow-lg">
              {loading ? (editMode ? 'Updating...' : 'Creating...') : (editMode ? 'Update Evaluation' : 'Create Evaluation')}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}

// ==================== HOMEWORK FORM DIALOG WITH EDIT ====================
export function HomeworkFormDialog({ open, onOpenChange, onSuccess, editMode = false, editData = null }: any) {
  const { createHomework, updateHomework, loading } = useAssessment();
  const [courses, setCourses] = useState<any[]>([]);
  const [batches, setBatches] = useState<any[]>([]);

  const [formData, setFormData] = useState({
    title: '',
    description: '',
    course_id: '',
    batch_id: '',
    total_marks: 10,
    due_date: '',
    task_details: '',
    submission_type: 'file' as 'file' | 'text' | 'both',
  });

  useEffect(() => {
    if (open && editMode && editData) {
      fetchAssessmentDetails(editData.id);
    } else if (open && !editMode) {
      resetForm();
    }
  }, [open, editMode, editData]);

  const fetchAssessmentDetails = async (id: string) => {
    try {
      const { data, error } = await supabase.from('assessments').select('*').eq('id', id).single();
      if (error) throw error;

      setFormData({
        title: data.title || '',
        description: data.description || '',
        course_id: data.course_id || '',
        batch_id: data.batch_id || '',
        total_marks: data.total_marks || 10,
        due_date: data.due_date ? new Date(data.due_date).toISOString().slice(0, 16) : '',
        task_details: data.task_details || '',
        submission_type: data.submission_type || 'file',
      });
    } catch (error) {
      toast.error('Failed to load assessment details');
    }
  };

  useEffect(() => { if (open) loadCourses(); }, [open]);
  useEffect(() => { if (formData.course_id) loadBatches(formData.course_id); }, [formData.course_id]);

  const loadCourses = async () => {
    const { data } = await supabase.from('courses').select('id, title').eq('status', 'published');
    setCourses(data || []);
  };

  const loadBatches = async (courseId: string) => {
    const { data } = await supabase.from('batches').select('id, name').eq('course_id', courseId).in('status', ['upcoming', 'active']);
    setBatches(data || []);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.course_id || !formData.batch_id) {
      toast.error('Please select course and batch');
      return;
    }

    try {
      if (editMode && editData) {
        await updateHomework(editData.id, formData);
        toast.success('Homework updated successfully');
      } else {
        await createHomework(formData);
        toast.success('Homework created successfully');
      }
      onOpenChange(false);
      onSuccess();
      resetForm();
    } catch (error) {
      toast.error(editMode ? 'Failed to update homework' : 'Failed to create homework');
    }
  };

  const resetForm = () => {
    setFormData({ title: '', description: '', course_id: '', batch_id: '', total_marks: 10, due_date: '', task_details: '', submission_type: 'file' });
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto bg-white">
        <DialogHeader>
          <DialogTitle className="text-2xl font-bold text-[#333333]">{editMode ? 'Edit Homework' : 'Create Homework'}</DialogTitle>
          <DialogDescription className="text-[#666666]">{editMode ? 'Update homework details' : 'Create daily or weekly homework tasks'}</DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-6 mt-4">
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-[#333333]">Basic Information</h3>
            <div className="space-y-2">
              <Label className="text-[#333333]">Homework Title <span className="text-red-500">*</span></Label>
              <Input value={formData.title} onChange={(e) => setFormData({ ...formData, title: e.target.value })} required className="bg-white/60 border-white/30" placeholder="e.g., Daily Practice Questions" />
            </div>
            <div className="space-y-2">
              <Label className="text-[#333333]">Description</Label>
              <Textarea value={formData.description} onChange={(e) => setFormData({ ...formData, description: e.target.value })} rows={2} className="bg-white/60 border-white/30" />
            </div>
          </div>

          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-[#333333]">Course & Batch</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label className="text-[#333333]">Course <span className="text-red-500">*</span></Label>
                <Select value={formData.course_id} onValueChange={(value: string) => setFormData({ ...formData, course_id: value, batch_id: '' })}>
                  <SelectTrigger className="bg-gray-50 border-gray-200"><SelectValue placeholder="Select course" /></SelectTrigger>
                  <SelectContent>{courses.map((c) => (<SelectItem key={c.id} value={c.id}>{c.title}</SelectItem>))}</SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label className="text-[#333333]">Batch <span className="text-red-500">*</span></Label>
                <Select value={formData.batch_id} onValueChange={(value: string) => setFormData({ ...formData, batch_id: value })} disabled={!formData.course_id}>
                  <SelectTrigger className="bg-gray-50 border-gray-200"><SelectValue placeholder="Select batch" /></SelectTrigger>
                  <SelectContent>{batches.map((b) => (<SelectItem key={b.id} value={b.id}>{b.name}</SelectItem>))}</SelectContent>
                </Select>
              </div>
            </div>
          </div>

          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-[#333333]">Homework Details</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label className="text-[#333333]">Total Marks <span className="text-red-500">*</span></Label>
                <Input type="number" min="1" value={formData.total_marks} onChange={(e) => setFormData({ ...formData, total_marks: parseInt(e.target.value) })} required className="bg-white/60 border-white/30" />
              </div>
              <div className="space-y-2">
                <Label className="text-[#333333]">Due Date <span className="text-red-500">*</span></Label>
                <Input type="datetime-local" value={formData.due_date} onChange={(e) => setFormData({ ...formData, due_date: e.target.value })} required className="bg-white/60 border-white/30" />
              </div>
            </div>
            <div className="space-y-2">
              <Label className="text-[#333333]">Task Details <span className="text-red-500">*</span></Label>
              <Textarea value={formData.task_details} onChange={(e) => setFormData({ ...formData, task_details: e.target.value })} rows={3} required className="bg-white/60 border-white/30" placeholder="Detailed task description..." />
            </div>
          </div>

          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-[#333333] flex items-center gap-2"><ClipboardList className="h-5 w-5 text-[#00843D]" />Submission Type</h3>
            <div className="space-y-2">
              <Label className="text-[#333333]">How should students submit? <span className="text-red-500">*</span></Label>
              <Select value={formData.submission_type} onValueChange={(value: any) => setFormData({ ...formData, submission_type: value })}>
                <SelectTrigger className="bg-gray-50 border-gray-200"><SelectValue /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="file">File Upload Only</SelectItem>
                  <SelectItem value="text">Text Answer Only</SelectItem>
                  <SelectItem value="both">File or Text</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="flex justify-end gap-3 pt-4 border-t border-white/30">
            <Button type="button" variant="outline" onClick={() => onOpenChange(false)} disabled={loading} className="border-white/30 bg-white/40 hover:bg-white/60">Cancel</Button>
            <Button type="submit" disabled={loading} className="bg-gradient-to-r from-[#00843D] to-[#00662F] hover:from-[#00662F] hover:to-[#00843D] text-white shadow-lg">
              {loading ? (editMode ? 'Updating...' : 'Creating...') : (editMode ? 'Update Homework' : 'Create Homework')}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}