import { useState, useEffect } from 'react';
import { X } from 'lucide-react';
import { Button } from '../../../components/ui/button';
import { Input } from '../../../components/ui/input';
import { Textarea } from '../../../components/ui/textarea';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from '../../../components/ui/dialog';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '../../../components/ui/select';
import { Label } from '../../../components/ui/label';
import { Course, CourseFormData } from '../../../types/course';
import { Badge } from '../../../components/ui/badge';

interface CourseFormDialogProps {
  open: boolean;
  onClose: () => void;
  onSubmit: (data: CourseFormData) => Promise<boolean>;
  course?: Course | null;
  mode: 'create' | 'edit';
}

export function CourseFormDialog({
  open,
  onClose,
  onSubmit,
  course,
  mode,
}: CourseFormDialogProps) {
  const [formData, setFormData] = useState<CourseFormData>({
    title: '',
    description: '',
    category: '',
    level: 'beginner',
    duration_weeks: 1,
    price: 0,
    instructor_id: '',
    status: 'draft',
    max_students: 30,
    prerequisites: [],
    learning_outcomes: [],
  });

  const [prerequisite, setPrerequisite] = useState('');
  const [outcome, setOutcome] = useState('');
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (course && mode === 'edit') {
      setFormData({
        title: course.title,
        description: course.description,
        category: course.category,
        level: course.level,
        duration_weeks: course.duration_weeks,
        price: course.price,
        instructor_id: course.instructor_id,
        thumbnail_url: course.thumbnail_url,
        status: course.status,
        max_students: course.max_students,
        start_date: course.start_date,
        end_date: course.end_date,
        syllabus: course.syllabus,
        prerequisites: course.prerequisites || [],
        learning_outcomes: course.learning_outcomes || [],
      });
    }
  }, [course, mode]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    const success = await onSubmit(formData);
    setSubmitting(false);
    if (success) {
      handleClose();
    }
  };

  const handleClose = () => {
    setFormData({
      title: '',
      description: '',
      category: '',
      level: 'beginner',
      duration_weeks: 1,
      price: 0,
      instructor_id: '',
      status: 'draft',
      max_students: 30,
      prerequisites: [],
      learning_outcomes: [],
    });
    setPrerequisite('');
    setOutcome('');
    onClose();
  };

  const addPrerequisite = () => {
    if (prerequisite.trim()) {
      setFormData({
        ...formData,
        prerequisites: [...(formData.prerequisites || []), prerequisite.trim()],
      });
      setPrerequisite('');
    }
  };

  const removePrerequisite = (index: number) => {
    setFormData({
      ...formData,
      prerequisites: formData.prerequisites?.filter((_, i) => i !== index),
    });
  };

  const addOutcome = () => {
    if (outcome.trim()) {
      setFormData({
        ...formData,
        learning_outcomes: [...(formData.learning_outcomes || []), outcome.trim()],
      });
      setOutcome('');
    }
  };

  const removeOutcome = (index: number) => {
    setFormData({
      ...formData,
      learning_outcomes: formData.learning_outcomes?.filter((_, i) => i !== index),
    });
  };

  return (
    <Dialog open={open} onOpenChange={handleClose}>
      <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto bg-white/95 backdrop-blur-xl border-white/20">
        <DialogHeader>
          <DialogTitle className="text-2xl font-bold text-[#333333]">
            {mode === 'create' ? 'Create New Course' : 'Edit Course'}
          </DialogTitle>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Basic Information */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-[#333333]">Basic Information</h3>

            <div className="space-y-2">
              <Label htmlFor="title">Course Title *</Label>
              <Input
                id="title"
                value={formData.title}
                onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                placeholder="e.g., Advanced Tajweed Masterclass"
                required
                className="bg-white/50 border-white/30"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="description">Description *</Label>
              <Textarea
                id="description"
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                placeholder="Describe what students will learn in this course..."
                rows={4}
                required
                className="bg-white/50 border-white/30"
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="category">Category *</Label>
                <Input
                  id="category"
                  value={formData.category}
                  onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                  placeholder="e.g., Quran, Arabic, Islamic Studies"
                  required
                  className="bg-white/50 border-white/30"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="level">Level *</Label>
                <Select
                  value={formData.level}
                  onValueChange={(value: any) => setFormData({ ...formData, level: value })}
                >
                  <SelectTrigger className="bg-white/50 border-white/30">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="beginner">Beginner</SelectItem>
                    <SelectItem value="intermediate">Intermediate</SelectItem>
                    <SelectItem value="advanced">Advanced</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="space-y-2">
                <Label htmlFor="duration">Duration (weeks) *</Label>
                <Input
                  id="duration"
                  type="number"
                  min="1"
                  value={formData.duration_weeks}
                  onChange={(e) =>
                    setFormData({ ...formData, duration_weeks: parseInt(e.target.value) })
                  }
                  required
                  className="bg-white/50 border-white/30"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="price">Price ($) *</Label>
                <Input
                  id="price"
                  type="number"
                  min="0"
                  step="0.01"
                  value={formData.price}
                  onChange={(e) => setFormData({ ...formData, price: parseFloat(e.target.value) })}
                  required
                  className="bg-white/50 border-white/30"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="max_students">Max Students *</Label>
                <Input
                  id="max_students"
                  type="number"
                  min="1"
                  value={formData.max_students}
                  onChange={(e) =>
                    setFormData({ ...formData, max_students: parseInt(e.target.value) })
                  }
                  required
                  className="bg-white/50 border-white/30"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="start_date">Start Date</Label>
                <Input
                  id="start_date"
                  type="date"
                  value={formData.start_date || ''}
                  onChange={(e) => setFormData({ ...formData, start_date: e.target.value })}
                  className="bg-white/50 border-white/30"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="end_date">End Date</Label>
                <Input
                  id="end_date"
                  type="date"
                  value={formData.end_date || ''}
                  onChange={(e) => setFormData({ ...formData, end_date: e.target.value })}
                  className="bg-white/50 border-white/30"
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="status">Status *</Label>
              <Select
                value={formData.status}
                onValueChange={(value: any) => setFormData({ ...formData, status: value })}
              >
                <SelectTrigger className="bg-white/50 border-white/30">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="draft">Draft</SelectItem>
                  <SelectItem value="published">Published</SelectItem>
                  <SelectItem value="archived">Archived</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="thumbnail_url">Thumbnail URL</Label>
              <Input
                id="thumbnail_url"
                value={formData.thumbnail_url || ''}
                onChange={(e) => setFormData({ ...formData, thumbnail_url: e.target.value })}
                placeholder="https://example.com/image.jpg"
                className="bg-white/50 border-white/30"
              />
            </div>
          </div>

          {/* Prerequisites */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-[#333333]">Prerequisites</h3>
            <div className="flex gap-2">
              <Input
                value={prerequisite}
                onChange={(e) => setPrerequisite(e.target.value)}
                placeholder="Add a prerequisite"
                onKeyPress={(e) => e.key === 'Enter' && (e.preventDefault(), addPrerequisite())}
                className="bg-white/50 border-white/30"
              />
              <Button type="button" onClick={addPrerequisite} variant="outline">
                Add
              </Button>
            </div>
            <div className="flex flex-wrap gap-2">
              {formData.prerequisites?.map((prereq, index) => (
                <Badge
                  key={index}
                  variant="secondary"
                  className="text-sm py-1 px-3 bg-purple-100 text-[#7E0B0B]"
                >
                  {prereq}
                  <X
                    className="w-3 h-3 ml-2 cursor-pointer"
                    onClick={() => removePrerequisite(index)}
                  />
                </Badge>
              ))}
            </div>
          </div>

          {/* Learning Outcomes */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-[#333333]">Learning Outcomes</h3>
            <div className="flex gap-2">
              <Input
                value={outcome}
                onChange={(e) => setOutcome(e.target.value)}
                placeholder="Add a learning outcome"
                onKeyPress={(e) => e.key === 'Enter' && (e.preventDefault(), addOutcome())}
                className="bg-white/50 border-white/30"
              />
              <Button type="button" onClick={addOutcome} variant="outline">
                Add
              </Button>
            </div>
            <div className="flex flex-wrap gap-2">
              {formData.learning_outcomes?.map((out, index) => (
                <Badge
                  key={index}
                  variant="secondary"
                  className="text-sm py-1 px-3 bg-green-100 text-[#00843D]"
                >
                  {out}
                  <X
                    className="w-3 h-3 ml-2 cursor-pointer"
                    onClick={() => removeOutcome(index)}
                  />
                </Badge>
              ))}
            </div>
          </div>

          {/* Syllabus */}
          <div className="space-y-2">
            <Label htmlFor="syllabus">Course Syllabus</Label>
            <Textarea
              id="syllabus"
              value={formData.syllabus || ''}
              onChange={(e) => setFormData({ ...formData, syllabus: e.target.value })}
              placeholder="Detailed course syllabus..."
              rows={6}
              className="bg-white/50 border-white/30"
            />
          </div>

          <DialogFooter className="gap-2">
            <Button type="button" variant="outline" onClick={handleClose}>
              Cancel
            </Button>
            <Button
              type="submit"
              disabled={submitting}
              className="bg-gradient-to-r from-[#00843D] to-[#00662F] hover:from-[#00662F] hover:to-[#00843D] text-white"
            >
              {submitting ? 'Saving...' : mode === 'create' ? 'Create Course' : 'Update Course'}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
