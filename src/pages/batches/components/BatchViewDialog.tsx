import { useEffect, useState } from 'react';
import { X, Users, Clock, Calendar, BookOpen, Award, TrendingUp } from 'lucide-react';
import { Button } from '../../../components/ui/button';
import { Badge } from '../../../components/ui/badge';
import { BatchWithDetails } from '../../../types/batchList.types';
import { motion, AnimatePresence } from 'framer-motion';

interface BatchViewDialogProps {
  batchId: string;
  isOpen: boolean;
  onClose: () => void;
  onEdit?: (batchId: string) => void;
  getBatch: (batchId: string) => Promise<BatchWithDetails | null>;
}

export function BatchViewDialog({ batchId, isOpen, onClose, onEdit, getBatch }: BatchViewDialogProps) {
  const [batch, setBatch] = useState<BatchWithDetails | null>(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (isOpen && batchId) {
      loadBatch();
    }
  }, [isOpen, batchId]);

  const loadBatch = async () => {
    setLoading(true);
    const data = await getBatch(batchId);
    setBatch(data);
    setLoading(false);
  };

  const formatSchedule = () => {
    if (!batch) return '';
    const days = batch.schedule_days.map(d => d.substring(0, 3)).join(', ');
    return `${days} • ${formatTime(batch.start_time)} - ${formatTime(batch.end_time)}`;
  };

  const formatTime = (time: string) => {
    const [hours, minutes] = time.split(':');
    const hour = parseInt(hours);
    const ampm = hour >= 12 ? 'PM' : 'AM';
    const displayHour = hour % 12 || 12;
    return `${displayHour}:${minutes} ${ampm}`;
  };

  const formatDate = (date: string) => {
    return new Date(date).toLocaleDateString('en-US', {
      month: 'long',
      day: 'numeric',
      year: 'numeric',
    });
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active':
        return 'bg-green-100 text-green-700';
      case 'upcoming':
        return 'bg-blue-100 text-blue-700';
      case 'completed':
        return 'bg-gray-100 text-gray-700';
      default:
        return 'bg-gray-100 text-gray-700';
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
            onClick={onClose}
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
            {loading || !batch ? (
              <div className="p-12 flex items-center justify-center">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#00843D]"></div>
              </div>
            ) : (
              <>
                {/* Header */}
                <div className="sticky top-0 bg-gradient-to-r from-[#00843D] to-[#00662F] text-white p-6 rounded-t-2xl">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <h2 className="text-2xl font-bold mb-2">{batch.name}</h2>
                      <p className="text-white/80">{batch.course?.title}</p>
                    </div>
                    <div className="flex items-center gap-2">
                      <Badge className={`${getStatusColor(batch.status)} shadow-md`}>
                        {batch.status}
                      </Badge>
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={onClose}
                        className="text-white hover:bg-white/20 rounded-xl"
                      >
                        <X className="w-5 h-5" />
                      </Button>
                    </div>
                  </div>
                </div>

                {/* Content */}
                <div className="p-6 space-y-6">
                  {/* Stats Grid */}
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    <motion.div
                      whileHover={{ y: -5 }}
                      className="bg-gradient-to-br from-green-50 to-green-100 p-4 rounded-xl border border-green-200"
                    >
                      <div className="flex items-center gap-2 mb-2">
                        <Users className="w-4 h-4 text-green-600" />
                        <p className="text-xs text-green-600 font-medium">Students</p>
                      </div>
                      <p className="text-2xl font-bold text-green-900">
                        {batch.stats?.active_students || 0}/{batch.capacity}
                      </p>
                    </motion.div>

                    <motion.div
                      whileHover={{ y: -5 }}
                      className="bg-gradient-to-br from-amber-50 to-amber-100 p-4 rounded-xl border border-amber-200"
                    >
                      <div className="flex items-center gap-2 mb-2">
                        <BookOpen className="w-4 h-4 text-amber-600" />
                        <p className="text-xs text-amber-600 font-medium">Lessons</p>
                      </div>
                      <p className="text-2xl font-bold text-amber-900">
                        {batch.stats?.completed_lessons || 0}/{batch.stats?.total_lessons || 0}
                      </p>
                    </motion.div>

                    <motion.div
                      whileHover={{ y: -5 }}
                      className="bg-gradient-to-br from-green-50 to-green-100 p-4 rounded-xl border border-green-200"
                    >
                      <div className="flex items-center gap-2 mb-2">
                        <Award className="w-4 h-4 text-green-600" />
                        <p className="text-xs text-green-600 font-medium">Attendance</p>
                      </div>
                      <p className="text-2xl font-bold text-green-900">
                        {Math.round(batch.stats?.average_attendance || 0)}%
                      </p>
                    </motion.div>

                    <motion.div
                      whileHover={{ y: -5 }}
                      className="bg-gradient-to-br from-orange-50 to-orange-100 p-4 rounded-xl border border-orange-200"
                    >
                      <div className="flex items-center gap-2 mb-2">
                        <TrendingUp className="w-4 h-4 text-orange-600" />
                        <p className="text-xs text-orange-600 font-medium">Progress</p>
                      </div>
                      <p className="text-2xl font-bold text-orange-900">
                        {Math.round(batch.stats?.progress_percentage || 0)}%
                      </p>
                    </motion.div>
                  </div>

                  {/* Details */}
                  <div className="space-y-4">
                    <div className="bg-gray-50 p-4 rounded-xl">
                      <div className="flex items-center gap-2 mb-2">
                        <Users className="w-4 h-4 text-[#C2922E]" />
                        <p className="text-sm font-semibold text-[#333333]">Teacher</p>
                      </div>
                      <p className="text-[#666666]">{batch.teacher?.name}</p>
                    </div>

                    <div className="bg-gray-50 p-4 rounded-xl">
                      <div className="flex items-center gap-2 mb-2">
                        <Clock className="w-4 h-4 text-[#C2922E]" />
                        <p className="text-sm font-semibold text-[#333333]">Schedule</p>
                      </div>
                      <p className="text-[#666666]">{formatSchedule()}</p>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div className="bg-gray-50 p-4 rounded-xl">
                        <div className="flex items-center gap-2 mb-2">
                          <Calendar className="w-4 h-4 text-[#C2922E]" />
                          <p className="text-sm font-semibold text-[#333333]">Start Date</p>
                        </div>
                        <p className="text-[#666666]">{formatDate(batch.start_date)}</p>
                      </div>

                      <div className="bg-gray-50 p-4 rounded-xl">
                        <div className="flex items-center gap-2 mb-2">
                          <Calendar className="w-4 h-4 text-[#C2922E]" />
                          <p className="text-sm font-semibold text-[#333333]">End Date</p>
                        </div>
                        <p className="text-[#666666]">{formatDate(batch.end_date)}</p>
                      </div>
                    </div>

                    {batch.course?.description && (
                      <div className="bg-gray-50 p-4 rounded-xl">
                        <p className="text-sm font-semibold text-[#333333] mb-2">Course Description</p>
                        <p className="text-[#666666] text-sm">{batch.course.description}</p>
                      </div>
                    )}
                  </div>
                </div>

                {/* Footer */}
                <div className="sticky bottom-0 bg-gray-50 p-6 rounded-b-2xl border-t flex gap-3">
                  <Button
                    onClick={onClose}
                    variant="outline"
                    className="flex-1 border-gray-300"
                  >
                    Close
                  </Button>
                  {onEdit && (
                    <Button
                      onClick={() => {
                        onEdit(batchId);
                        onClose();
                      }}
                      className="flex-1 bg-gradient-to-r from-[#00843D] to-[#00662F] hover:from-[#00662F] hover:to-[#00843D] text-white"
                    >
                      Edit Batch
                    </Button>
                  )}
                </div>
              </>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}