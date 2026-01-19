import { useEffect, useState } from 'react';
import { X, Save, Loader2 } from 'lucide-react';
import { Button } from '../../../components/ui/button';
import { BatchFormData, BatchStatus } from '../../../types/batchList.types';
import { motion, AnimatePresence } from 'framer-motion';
import { supabase } from '../../../lib/supabaseClient';

interface BatchFormDialogProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (data: BatchFormData) => Promise<void>;
  batchId?: string;
  initialData?: Partial<BatchFormData>;
}

interface Course {
  id: string;
  title: string;
}

interface Teacher {
  id: string;
  name: string;
}

const WEEKDAYS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];

const STATUS_OPTIONS: { value: BatchStatus; label: string }[] = [
  { value: 'draft', label: 'Draft' },
  { value: 'upcoming', label: 'Upcoming' },
  { value: 'active', label: 'Active' },
  { value: 'completed', label: 'Completed' },
  { value: 'archived', label: 'Archived' },
];

export function BatchFormDialog({ isOpen, onClose, onSubmit, batchId, initialData }: BatchFormDialogProps) {
  const isEdit = Boolean(batchId);

  // Form state
  const [formData, setFormData] = useState<BatchFormData>({
    name: '',
    course_id: '',
    teacher_id: '',
    schedule_days: [],
    start_time: '09:00',
    end_time: '11:00',
    start_date: '',
    end_date: '',
    capacity: 30,
    status: 'upcoming',
  });

  // Dropdown data
  const [courses, setCourses] = useState<Course[]>([]);
  const [teachers, setTeachers] = useState<Teacher[]>([]);
  const [loadingData, setLoadingData] = useState(false);

  // UI state
  const [submitting, setSubmitting] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  // ============================================
  // LOAD DROPDOWN DATA
  // ============================================
  useEffect(() => {
    if (isOpen) {
      loadDropdownData();
    }
  }, [isOpen]);

  // ============================================
  // SET INITIAL DATA
  // ============================================
  useEffect(() => {
    if (initialData) {
      setFormData((prev) => ({
        ...prev,
        ...initialData,
      }));
    }
  }, [initialData]);

  const loadDropdownData = async () => {
    setLoadingData(true);
    try {
      // Load courses
      const { data: coursesData, error: coursesError } = await supabase
        .from('courses')
        .select('id, title')
        .eq('status', 'published')
        .order('title');

      if (coursesError) throw coursesError;
      setCourses(coursesData || []);

      // Load teachers
      const { data: teachersData, error: teachersError } = await supabase
        .from('user_profiles')
        .select('id, name')
        .eq('role', 'teacher')
        .order('name');

      if (teachersError) throw teachersError;
      setTeachers(teachersData || []);
    } catch (error) {
      console.error('Error loading dropdown data:', error);
    } finally {
      setLoadingData(false);
    }
  };

  // ============================================
  // VALIDATION
  // ============================================
  const validate = (): boolean => {
    const newErrors: Record<string, string> = {};

    if (!formData.name.trim()) {
      newErrors.name = 'Batch name is required';
    }

    if (!formData.course_id) {
      newErrors.course_id = 'Please select a course';
    }

    if (!formData.teacher_id) {
      newErrors.teacher_id = 'Please select a teacher';
    }

    if (formData.schedule_days.length === 0) {
      newErrors.schedule_days = 'Select at least one day';
    }

    if (!formData.start_time) {
      newErrors.start_time = 'Start time is required';
    }

    if (!formData.end_time) {
      newErrors.end_time = 'End time is required';
    }

    if (formData.start_time && formData.end_time && formData.start_time >= formData.end_time) {
      newErrors.end_time = 'End time must be after start time';
    }

    if (!formData.start_date) {
      newErrors.start_date = 'Start date is required';
    }

    if (!formData.end_date) {
      newErrors.end_date = 'End date is required';
    }

    if (formData.start_date && formData.end_date && formData.start_date >= formData.end_date) {
      newErrors.end_date = 'End date must be after start date';
    }

    if (formData.capacity < 1) {
      newErrors.capacity = 'Capacity must be at least 1';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // ============================================
  // HANDLE SUBMIT
  // ============================================
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!validate()) return;

    setSubmitting(true);
    try {
      await onSubmit(formData);
      handleClose();
    } catch (error: any) {
      setErrors({ submit: error.message || 'Failed to save batch' });
    } finally {
      setSubmitting(false);
    }
  };

  // ============================================
  // HANDLE CLOSE
  // ============================================
  const handleClose = () => {
    setFormData({
      name: '',
      course_id: '',
      teacher_id: '',
      schedule_days: [],
      start_time: '09:00',
      end_time: '11:00',
      start_date: '',
      end_date: '',
      capacity: 30,
      status: 'upcoming',
    });
    setErrors({});
    onClose();
  };

  // ============================================
  // HANDLE WEEKDAY TOGGLE
  // ============================================
  const toggleWeekday = (day: string) => {
    setFormData((prev) => ({
      ...prev,
      schedule_days: prev.schedule_days.includes(day)
        ? prev.schedule_days.filter((d) => d !== day)
        : [...prev.schedule_days, day],
    }));
    // Clear error when user makes selection
    if (errors.schedule_days) {
      setErrors((prev) => ({ ...prev, schedule_days: '' }));
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={handleClose}
            className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50"
          />

          {/* Dialog */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ type: 'spring', duration: 0.5 }}
            className="fixed left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-3xl max-h-[90vh] overflow-y-auto bg-white rounded-2xl shadow-2xl z-50"
          >
            <form onSubmit={handleSubmit}>
              {/* Header */}
              <div className="sticky top-0 bg-gradient-to-r from-[#00843D] to-[#00662F] text-white p-6 rounded-t-2xl">
                <div className="flex items-center justify-between">
                  <h2 className="text-2xl font-bold">{isEdit ? 'Edit Batch' : 'Create New Batch'}</h2>
                  <Button
                    type="button"
                    variant="ghost"
                    size="icon"
                    onClick={handleClose}
                    className="text-white hover:bg-white/20 rounded-xl"
                  >
                    <X className="w-5 h-5" />
                  </Button>
                </div>
              </div>

              {/* Content */}
              <div className="p-6 space-y-6">
                {loadingData ? (
                  <div className="py-12 flex items-center justify-center">
                    <Loader2 className="w-8 h-8 animate-spin text-[#00843D]" />
                  </div>
                ) : (
                  <>
                    {/* Batch Name */}
                    <div>
                      <label className="block text-sm font-semibold text-[#333333] mb-2">
                        Batch Name <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="text"
                        value={formData.name}
                        onChange={(e) => {
                          setFormData({ ...formData, name: e.target.value });
                          if (errors.name) setErrors({ ...errors, name: '' });
                        }}
                        className={`w-full px-4 py-2.5 rounded-xl border ${errors.name ? 'border-red-300 bg-red-50' : 'border-gray-300'
                          } focus:outline-none focus:ring-2 focus:ring-[#C2922E] focus:border-transparent transition-all`}
                        placeholder="e.g., Morning Quran Studies - Batch A"
                      />
                      {errors.name && <p className="mt-1 text-sm text-red-600">{errors.name}</p>}
                    </div>

                    {/* Course Selection */}
                    <div>
                      <label className="block text-sm font-semibold text-[#333333] mb-2">
                        Course <span className="text-red-500">*</span>
                      </label>
                      <select
                        value={formData.course_id}
                        onChange={(e) => {
                          setFormData({ ...formData, course_id: e.target.value });
                          if (errors.course_id) setErrors({ ...errors, course_id: '' });
                        }}
                        className={`w-full px-4 py-2.5 rounded-xl border ${errors.course_id ? 'border-red-300 bg-red-50' : 'border-gray-300'
                          } focus:outline-none focus:ring-2 focus:ring-[#C2922E] focus:border-transparent transition-all`}
                      >
                        <option value="">Select a course</option>
                        {courses.map((course) => (
                          <option key={course.id} value={course.id}>
                            {course.title}
                          </option>
                        ))}
                      </select>
                      {errors.course_id && <p className="mt-1 text-sm text-red-600">{errors.course_id}</p>}
                    </div>

                    {/* Teacher Selection */}
                    <div>
                      <label className="block text-sm font-semibold text-[#333333] mb-2">
                        Teacher <span className="text-red-500">*</span>
                      </label>
                      <select
                        value={formData.teacher_id}
                        onChange={(e) => {
                          setFormData({ ...formData, teacher_id: e.target.value });
                          if (errors.teacher_id) setErrors({ ...errors, teacher_id: '' });
                        }}
                        className={`w-full px-4 py-2.5 rounded-xl border ${errors.teacher_id ? 'border-red-300 bg-red-50' : 'border-gray-300'
                          } focus:outline-none focus:ring-2 focus:ring-[#C2922E] focus:border-transparent transition-all`}
                      >
                        <option value="">Select a teacher</option>
                        {teachers.map((teacher) => (
                          <option key={teacher.id} value={teacher.id}>
                            {teacher.name}
                          </option>
                        ))}
                      </select>
                      {errors.teacher_id && <p className="mt-1 text-sm text-red-600">{errors.teacher_id}</p>}
                    </div>

                    {/* Schedule Days */}
                    <div>
                      <label className="block text-sm font-semibold text-[#333333] mb-2">
                        Schedule Days <span className="text-red-500">*</span>
                      </label>
                      <div className="grid grid-cols-7 gap-2">
                        {WEEKDAYS.map((day) => (
                          <button
                            key={day}
                            type="button"
                            onClick={() => toggleWeekday(day)}
                            className={`px-3 py-2 rounded-lg text-sm font-medium transition-all ${formData.schedule_days.includes(day)
                                ? 'bg-gradient-to-r from-[#00843D] to-[#00662F] text-white shadow-lg'
                                : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                              }`}
                          >
                            {day.substring(0, 3)}
                          </button>
                        ))}
                      </div>
                      {errors.schedule_days && <p className="mt-1 text-sm text-red-600">{errors.schedule_days}</p>}
                    </div>

                    {/* Time Range */}
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-semibold text-[#333333] mb-2">
                          Start Time <span className="text-red-500">*</span>
                        </label>
                        <input
                          type="time"
                          value={formData.start_time}
                          onChange={(e) => {
                            setFormData({ ...formData, start_time: e.target.value });
                            if (errors.start_time) setErrors({ ...errors, start_time: '' });
                          }}
                          className={`w-full px-4 py-2.5 rounded-xl border ${errors.start_time ? 'border-red-300 bg-red-50' : 'border-gray-300'
                            } focus:outline-none focus:ring-2 focus:ring-[#C2922E] focus:border-transparent transition-all`}
                        />
                        {errors.start_time && <p className="mt-1 text-sm text-red-600">{errors.start_time}</p>}
                      </div>

                      <div>
                        <label className="block text-sm font-semibold text-[#333333] mb-2">
                          End Time <span className="text-red-500">*</span>
                        </label>
                        <input
                          type="time"
                          value={formData.end_time}
                          onChange={(e) => {
                            setFormData({ ...formData, end_time: e.target.value });
                            if (errors.end_time) setErrors({ ...errors, end_time: '' });
                          }}
                          className={`w-full px-4 py-2.5 rounded-xl border ${errors.end_time ? 'border-red-300 bg-red-50' : 'border-gray-300'
                            } focus:outline-none focus:ring-2 focus:ring-[#C2922E] focus:border-transparent transition-all`}
                        />
                        {errors.end_time && <p className="mt-1 text-sm text-red-600">{errors.end_time}</p>}
                      </div>
                    </div>

                    {/* Date Range */}
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-semibold text-[#333333] mb-2">
                          Start Date <span className="text-red-500">*</span>
                        </label>
                        <input
                          type="date"
                          value={formData.start_date}
                          onChange={(e) => {
                            setFormData({ ...formData, start_date: e.target.value });
                            if (errors.start_date) setErrors({ ...errors, start_date: '' });
                          }}
                          className={`w-full px-4 py-2.5 rounded-xl border ${errors.start_date ? 'border-red-300 bg-red-50' : 'border-gray-300'
                            } focus:outline-none focus:ring-2 focus:ring-[#C2922E] focus:border-transparent transition-all`}
                        />
                        {errors.start_date && <p className="mt-1 text-sm text-red-600">{errors.start_date}</p>}
                      </div>

                      <div>
                        <label className="block text-sm font-semibold text-[#333333] mb-2">
                          End Date <span className="text-red-500">*</span>
                        </label>
                        <input
                          type="date"
                          value={formData.end_date}
                          onChange={(e) => {
                            setFormData({ ...formData, end_date: e.target.value });
                            if (errors.end_date) setErrors({ ...errors, end_date: '' });
                          }}
                          className={`w-full px-4 py-2.5 rounded-xl border ${errors.end_date ? 'border-red-300 bg-red-50' : 'border-gray-300'
                            } focus:outline-none focus:ring-2 focus:ring-[#C2922E] focus:border-transparent transition-all`}
                        />
                        {errors.end_date && <p className="mt-1 text-sm text-red-600">{errors.end_date}</p>}
                      </div>
                    </div>

                    {/* Capacity & Status */}
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-semibold text-[#333333] mb-2">
                          Capacity <span className="text-red-500">*</span>
                        </label>
                        <input
                          type="number"
                          min="1"
                          value={formData.capacity}
                          onChange={(e) => {
                            setFormData({ ...formData, capacity: parseInt(e.target.value) || 1 });
                            if (errors.capacity) setErrors({ ...errors, capacity: '' });
                          }}
                          className={`w-full px-4 py-2.5 rounded-xl border ${errors.capacity ? 'border-red-300 bg-red-50' : 'border-gray-300'
                            } focus:outline-none focus:ring-2 focus:ring-[#C2922E] focus:border-transparent transition-all`}
                        />
                        {errors.capacity && <p className="mt-1 text-sm text-red-600">{errors.capacity}</p>}
                      </div>

                      <div>
                        <label className="block text-sm font-semibold text-[#333333] mb-2">Status</label>
                        <select
                          value={formData.status}
                          onChange={(e) => setFormData({ ...formData, status: e.target.value as BatchStatus })}
                          className="w-full px-4 py-2.5 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-[#C2922E] focus:border-transparent transition-all"
                        >
                          {STATUS_OPTIONS.map((option) => (
                            <option key={option.value} value={option.value}>
                              {option.label}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>

                    {/* Error Message */}
                    {errors.submit && (
                      <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-xl">
                        {errors.submit}
                      </div>
                    )}
                  </>
                )}
              </div>

              {/* Footer */}
              <div className="sticky bottom-0 bg-gray-50 p-6 rounded-b-2xl border-t flex gap-3">
                <Button
                  type="button"
                  onClick={handleClose}
                  variant="outline"
                  className="flex-1 border-gray-300"
                  disabled={submitting}
                >
                  Cancel
                </Button>
                <Button
                  type="submit"
                  disabled={submitting || loadingData}
                  className="flex-1 bg-gradient-to-r from-[#00843D] to-[#00662F] hover:from-[#00662F] hover:to-[#00843D] text-white"
                >
                  {submitting ? (
                    <>
                      <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                      Saving...
                    </>
                  ) : (
                    <>
                      <Save className="w-4 h-4 mr-2" />
                      {isEdit ? 'Update Batch' : 'Create Batch'}
                    </>
                  )}
                </Button>
              </div>
            </form>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}