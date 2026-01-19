// src/components/ScheduleFormDialog.tsx

import { useState, useEffect } from 'react';
import { X, Calendar, Clock, MapPin, Users, BookOpen, User } from 'lucide-react';
import { Button } from '../../../components/ui/button';
import { Card } from '../../../components/ui/card';
import type { ScheduleDetailed, ScheduleFormData, BatchOption, CourseOption, TeacherOption } from '../../../hooks/useSchedule';

interface ScheduleFormDialogProps {
  open: boolean;
  onClose: () => void;
  onSubmit: (data: ScheduleFormData) => Promise<void>;
  schedule?: ScheduleDetailed;
  batches: BatchOption[];
  courses: CourseOption[];
  teachers: TeacherOption[];
}

export function ScheduleFormDialog({
  open,
  onClose,
  onSubmit,
  schedule,
  batches,
  courses,
  teachers,
}: ScheduleFormDialogProps) {
  const [formData, setFormData] = useState<ScheduleFormData>({
    batch_id: '',
    course_id: '',
    teacher_id: '',
    title: '',
    description: '',
    schedule_date: new Date().toISOString().split('T')[0],
    start_time: '09:00',
    end_time: '11:00',
    room: '',
    location_details: '',
    schedule_type: 'class',
    notes: '',
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Initialize form with existing schedule data
  useEffect(() => {
    if (schedule) {
      setFormData({
        batch_id: schedule.batch_id,
        course_id: schedule.course_id,
        teacher_id: schedule.teacher_id,
        title: schedule.title,
        description: schedule.description || '',
        schedule_date: schedule.schedule_date,
        start_time: schedule.start_time.substring(0, 5), // HH:MM
        end_time: schedule.end_time.substring(0, 5),
        room: schedule.room,
        location_details: schedule.location_details || '',
        schedule_type: schedule.schedule_type,
        notes: schedule.notes || '',
      });
    } else {
      // Reset form for new schedule
      setFormData({
        batch_id: '',
        course_id: '',
        teacher_id: '',
        title: '',
        description: '',
        schedule_date: new Date().toISOString().split('T')[0],
        start_time: '09:00',
        end_time: '11:00',
        room: '',
        location_details: '',
        schedule_type: 'class',
        notes: '',
      });
    }
    setError(null);
  }, [schedule, open]);

  // Auto-populate course and teacher when batch is selected
  useEffect(() => {
    if (formData.batch_id && !schedule) {
      const selectedBatch = batches.find((b) => b.id === formData.batch_id);
      if (selectedBatch) {
        setFormData((prev) => ({
          ...prev,
          course_id: selectedBatch.course_id,
          teacher_id: selectedBatch.teacher_id,
        }));
      }
    }
  }, [formData.batch_id, batches, schedule]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    // Validation
    if (!formData.batch_id || !formData.course_id || !formData.teacher_id) {
      setError('Please select batch, course, and teacher');
      return;
    }

    if (!formData.title.trim()) {
      setError('Title is required');
      return;
    }

    if (!formData.room.trim()) {
      setError('Room is required');
      return;
    }

    // Validate time
    if (formData.start_time >= formData.end_time) {
      setError('End time must be after start time');
      return;
    }

    try {
      setLoading(true);
      await onSubmit(formData);
      onClose();
    } catch (err: any) {
      setError(err.message || 'Failed to save schedule');
    } finally {
      setLoading(false);
    }
  };

  if (!open) return null;

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <Card className="w-full max-w-3xl max-h-[90vh] overflow-y-auto bg-white/95 backdrop-blur-xl border border-white/20 shadow-2xl rounded-3xl">
        <div className="p-6">
          {/* Header */}
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold text-[#333333]">
              {schedule ? 'Edit Schedule' : 'Create New Schedule'}
            </h2>
            <Button
              variant="ghost"
              size="icon"
              onClick={onClose}
              className="rounded-full hover:bg-gray-100"
            >
              <X className="w-5 h-5" />
            </Button>
          </div>

          {/* Error Message */}
          {error && (
            <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-lg text-red-700 text-sm">
              {error}
            </div>
          )}

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Batch Selection */}
            <div>
              <label className="block text-sm font-medium text-[#333333] mb-2">
                <Users className="w-4 h-4 inline mr-2" />
                Batch *
              </label>
              <select
                value={formData.batch_id}
                onChange={(e) => setFormData({ ...formData, batch_id: e.target.value })}
                className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-[#00843D] focus:ring-2 focus:ring-[#00843D]/20 outline-none transition-all"
                required
              >
                <option value="">Select Batch</option>
                {batches.map((batch) => (
                  <option key={batch.id} value={batch.id}>
                    {batch.name}
                  </option>
                ))}
              </select>
            </div>

            {/* Course (Auto-filled) */}
            <div>
              <label className="block text-sm font-medium text-[#333333] mb-2">
                <BookOpen className="w-4 h-4 inline mr-2" />
                Course *
              </label>
              <select
                value={formData.course_id}
                onChange={(e) => setFormData({ ...formData, course_id: e.target.value })}
                className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-gray-50 outline-none"
                disabled
                required
              >
                <option value="">Select Course</option>
                {courses.map((course) => (
                  <option key={course.id} value={course.id}>
                    {course.title}
                  </option>
                ))}
              </select>
              <p className="text-xs text-[#666666] mt-1">Auto-filled based on selected batch</p>
            </div>

            {/* Teacher (Auto-filled) */}
            <div>
              <label className="block text-sm font-medium text-[#333333] mb-2">
                <User className="w-4 h-4 inline mr-2" />
                Teacher *
              </label>
              <select
                value={formData.teacher_id}
                onChange={(e) => setFormData({ ...formData, teacher_id: e.target.value })}
                className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-gray-50 outline-none"
                disabled
                required
              >
                <option value="">Select Teacher</option>
                {teachers.map((teacher) => (
                  <option key={teacher.id} value={teacher.id}>
                    {teacher.name} ({teacher.email})
                  </option>
                ))}
              </select>
              <p className="text-xs text-[#666666] mt-1">Auto-filled based on selected batch</p>
            </div>

            {/* Title */}
            <div>
              <label className="block text-sm font-medium text-[#333333] mb-2">
                Title *
              </label>
              <input
                type="text"
                value={formData.title}
                onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-[#00843D] focus:ring-2 focus:ring-[#00843D]/20 outline-none transition-all"
                placeholder="e.g., Quran Recitation - Session 5"
                required
              />
            </div>

            {/* Description */}
            <div>
              <label className="block text-sm font-medium text-[#333333] mb-2">
                Description
              </label>
              <textarea
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-[#00843D] focus:ring-2 focus:ring-[#00843D]/20 outline-none transition-all resize-none"
                rows={3}
                placeholder="Brief description of the session..."
              />
            </div>

            {/* Date and Time */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <label className="block text-sm font-medium text-[#333333] mb-2">
                  <Calendar className="w-4 h-4 inline mr-2" />
                  Date *
                </label>
                <input
                  type="date"
                  value={formData.schedule_date}
                  onChange={(e) => setFormData({ ...formData, schedule_date: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-[#00843D] focus:ring-2 focus:ring-[#00843D]/20 outline-none transition-all"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-[#333333] mb-2">
                  <Clock className="w-4 h-4 inline mr-2" />
                  Start Time *
                </label>
                <input
                  type="time"
                  value={formData.start_time}
                  onChange={(e) => setFormData({ ...formData, start_time: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-[#00843D] focus:ring-2 focus:ring-[#00843D]/20 outline-none transition-all"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-[#333333] mb-2">
                  <Clock className="w-4 h-4 inline mr-2" />
                  End Time *
                </label>
                <input
                  type="time"
                  value={formData.end_time}
                  onChange={(e) => setFormData({ ...formData, end_time: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-[#00843D] focus:ring-2 focus:ring-[#00843D]/20 outline-none transition-all"
                  required
                />
              </div>
            </div>

            {/* Room and Location */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-[#333333] mb-2">
                  <MapPin className="w-4 h-4 inline mr-2" />
                  Room *
                </label>
                <input
                  type="text"
                  value={formData.room}
                  onChange={(e) => setFormData({ ...formData, room: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-[#00843D] focus:ring-2 focus:ring-[#00843D]/20 outline-none transition-all"
                  placeholder="e.g., Hall A, Room 101"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-[#333333] mb-2">
                  Location Details
                </label>
                <input
                  type="text"
                  value={formData.location_details}
                  onChange={(e) => setFormData({ ...formData, location_details: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-[#00843D] focus:ring-2 focus:ring-[#00843D]/20 outline-none transition-all"
                  placeholder="Additional location info"
                />
              </div>
            </div>

            {/* Schedule Type */}
            <div>
              <label className="block text-sm font-medium text-[#333333] mb-2">
                Schedule Type *
              </label>
              <div className="flex flex-wrap gap-2">
                {(['class', 'exam', 'workshop', 'seminar'] as const).map((type) => (
                  <button
                    key={type}
                    type="button"
                    onClick={() => setFormData({ ...formData, schedule_type: type })}
                    className={`px-4 py-2 rounded-lg font-medium transition-all ${formData.schedule_type === type
                        ? 'bg-gradient-to-r from-[#00843D] to-[#00662F] text-white'
                        : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                      }`}
                  >
                    {type.charAt(0).toUpperCase() + type.slice(1)}
                  </button>
                ))}
              </div>
            </div>

            {/* Notes */}
            <div>
              <label className="block text-sm font-medium text-[#333333] mb-2">
                Notes
              </label>
              <textarea
                value={formData.notes}
                onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-[#00843D] focus:ring-2 focus:ring-[#00843D]/20 outline-none transition-all resize-none"
                rows={2}
                placeholder="Any additional notes..."
              />
            </div>

            {/* Actions */}
            <div className="flex gap-3 pt-4">
              <Button
                type="button"
                variant="outline"
                onClick={onClose}
                className="flex-1 rounded-xl border-gray-200 hover:bg-gray-50"
                disabled={loading}
              >
                Cancel
              </Button>
              <Button
                type="submit"
                className="flex-1 bg-gradient-to-r from-[#00843D] to-[#00662F] text-white rounded-xl hover:shadow-lg transition-all"
                disabled={loading}
              >
                {loading ? 'Saving...' : schedule ? 'Update Schedule' : 'Create Schedule'}
              </Button>
            </div>
          </form>
        </div>
      </Card>
    </div>
  );
}