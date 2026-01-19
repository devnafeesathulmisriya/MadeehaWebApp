import { Calendar, Users, Clock, BookOpen, Award, CheckCircle2 } from 'lucide-react';
import { Button } from '../../../components/ui/button';
import { Badge } from '../../../components/ui/badge';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from '../../../components/ui/dialog';
import { Course } from '../../../types/course';
import { motion } from 'framer-motion';

interface CourseViewDialogProps {
  open: boolean;
  onClose: () => void;
  course: Course | null;
  onEnroll?: (courseId: string) => Promise<boolean>;
  onEdit?: (course: Course) => void;
  userRole?: 'admin' | 'teacher' | 'student';
}

export function CourseViewDialog({
  open,
  onClose,
  course,
  onEnroll,
  onEdit,
  userRole = 'student',
}: CourseViewDialogProps) {
  if (!course) return null;

  const progressPercentage = Math.round(
    (course.enrolled_students / course.max_students) * 100
  );

  const handleEnroll = async () => {
    if (onEnroll) {
      await onEnroll(course.id);
    }
  };

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto bg-white/95 backdrop-blur-xl border-white/20">
        <DialogHeader>
          <div className="flex items-start justify-between">
            <div className="flex-1">
              <DialogTitle className="text-3xl font-bold text-[#333333] mb-2">
                {course.title}
              </DialogTitle>
              <div className="flex items-center gap-3 flex-wrap">
                <Badge
                  className={`${course.status === 'published'
                      ? 'bg-green-100 text-green-700'
                      : course.status === 'draft'
                        ? 'bg-yellow-100 text-yellow-700'
                        : 'bg-gray-100 text-gray-700'
                    }`}
                >
                  {course.status}
                </Badge>
                <Badge
                  className={`${course.level === 'beginner'
                      ? 'bg-blue-100 text-blue-700'
                      : course.level === 'intermediate'
                        ? 'bg-purple-100 text-[#7E0B0B]'
                        : 'bg-red-100 text-[#7E0B0B]'
                    }`}
                >
                  {course.level}
                </Badge>
                <Badge variant="outline" className="bg-white/50">
                  {course.category}
                </Badge>
              </div>
            </div>
            {course.thumbnail_url && (
              <motion.img
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                src={course.thumbnail_url}
                alt={course.title}
                className="w-32 h-32 object-cover rounded-xl shadow-lg"
              />
            )}
          </div>
        </DialogHeader>

        <div className="space-y-6">
          {/* Stats Grid */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <motion.div
              whileHover={{ y: -5 }}
              className="bg-gradient-to-br from-purple-50 to-purple-100/50 p-4 rounded-xl border border-purple-200/50"
            >
              <div className="flex items-center gap-2 text-[#004F24] mb-1">
                <Clock className="w-4 h-4" />
                <span className="text-xs font-medium">Duration</span>
              </div>
              <p className="text-lg font-bold text-[#004F24]">
                {course.duration_weeks} weeks
              </p>
            </motion.div>

            <motion.div
              whileHover={{ y: -5 }}
              className="bg-gradient-to-br from-blue-50 to-blue-100/50 p-4 rounded-xl border border-blue-200/50"
            >
              <div className="flex items-center gap-2 text-[#7E0B0B] mb-1">
                <Users className="w-4 h-4" />
                <span className="text-xs font-medium">Students</span>
              </div>
              <p className="text-lg font-bold text-[#7E0B0B]">
                {course.enrolled_students}/{course.max_students}
              </p>
            </motion.div>

            <motion.div
              whileHover={{ y: -5 }}
              className="bg-gradient-to-br from-green-50 to-green-100/50 p-4 rounded-xl border border-green-200/50"
            >
              <div className="flex items-center gap-2 text-[#00843D] mb-1">
                <Award className="w-4 h-4" />
                <span className="text-xs font-medium">Price</span>
              </div>
              <p className="text-lg font-bold text-[#00843D]">
                ${course.price}
              </p>
            </motion.div>

            <motion.div
              whileHover={{ y: -5 }}
              className="bg-gradient-to-br from-orange-50 to-orange-100/50 p-4 rounded-xl border border-orange-200/50"
            >
              <div className="flex items-center gap-2 text-[#C2922E] mb-1">
                <BookOpen className="w-4 h-4" />
                <span className="text-xs font-medium">Instructor</span>
              </div>
              <p className="text-sm font-bold text-[#C2922E] truncate">
                {course.instructor_name || 'TBD'}
              </p>
            </motion.div>
          </div>

          {/* Enrollment Progress */}
          <div className="space-y-2">
            <div className="flex items-center justify-between text-sm">
              <span className="text-[#666666] font-medium">Enrollment Progress</span>
              <span className="text-[#333333] font-bold">{progressPercentage}%</span>
            </div>
            <div className="w-full h-3 bg-white/60 backdrop-blur-sm rounded-full overflow-hidden shadow-inner">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${progressPercentage}%` }}
                transition={{ duration: 1, ease: 'easeOut' }}
                className="h-full bg-gradient-to-r from-[#00843D] to-[#7E0B0B] rounded-full"
              />
            </div>
          </div>

          {/* Description */}
          <div className="space-y-2">
            <h3 className="text-lg font-semibold text-[#333333]">About This Course</h3>
            <p className="text-[#666666] leading-relaxed">{course.description}</p>
          </div>

          {/* Course Dates */}
          {(course.start_date || course.end_date) && (
            <div className="flex items-center gap-6 text-sm bg-gradient-to-r from-blue-50 to-blue-100/50 p-4 rounded-xl border border-blue-200/50">
              {course.start_date && (
                <div className="flex items-center gap-2">
                  <Calendar className="w-4 h-4 text-blue-600" />
                  <span className="text-blue-900">
                    <span className="font-medium">Start:</span>{' '}
                    {new Date(course.start_date).toLocaleDateString()}
                  </span>
                </div>
              )}
              {course.end_date && (
                <div className="flex items-center gap-2">
                  <Calendar className="w-4 h-4 text-blue-600" />
                  <span className="text-blue-900">
                    <span className="font-medium">End:</span>{' '}
                    {new Date(course.end_date).toLocaleDateString()}
                  </span>
                </div>
              )}
            </div>
          )}

          {/* Prerequisites */}
          {course.prerequisites && course.prerequisites.length > 0 && (
            <div className="space-y-3">
              <h3 className="text-lg font-semibold text-[#333333]">Prerequisites</h3>
              <div className="space-y-2">
                {course.prerequisites.map((prereq, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className="flex items-start gap-2"
                  >
                    <CheckCircle2 className="w-5 h-5 text-[#7E0B0B] flex-shrink-0 mt-0.5" />
                    <span className="text-[#666666]">{prereq}</span>
                  </motion.div>
                ))}
              </div>
            </div>
          )}

          {/* Learning Outcomes */}
          {course.learning_outcomes && course.learning_outcomes.length > 0 && (
            <div className="space-y-3">
              <h3 className="text-lg font-semibold text-[#333333]">What You'll Learn</h3>
              <div className="space-y-2">
                {course.learning_outcomes.map((outcome, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className="flex items-start gap-2"
                  >
                    <CheckCircle2 className="w-5 h-5 text-[#00843D] flex-shrink-0 mt-0.5" />
                    <span className="text-[#666666]">{outcome}</span>
                  </motion.div>
                ))}
              </div>
            </div>
          )}

          {/* Syllabus */}
          {course.syllabus && (
            <div className="space-y-2">
              <h3 className="text-lg font-semibold text-[#333333]">Course Syllabus</h3>
              <div className="bg-white/50 backdrop-blur-sm p-4 rounded-xl border border-white/30">
                <p className="text-[#666666] whitespace-pre-wrap">{course.syllabus}</p>
              </div>
            </div>
          )}
        </div>

        <DialogFooter className="gap-2">
          <Button variant="outline" onClick={onClose}>
            Close
          </Button>
          {userRole === 'admin' || userRole === 'teacher' ? (
            <Button
              onClick={() => onEdit && onEdit(course)}
              className="bg-gradient-to-r from-[#00843D] to-[#00662F] hover:from-[#00662F] hover:to-[#00843D] text-white"
            >
              Edit Course
            </Button>
          ) : (
            course.status === 'published' &&
            course.enrolled_students < course.max_students && (
              <Button
                onClick={handleEnroll}
                className="bg-gradient-to-r from-[#00843D] to-[#00662F] hover:from-[#00662F] hover:to-[#00843D] text-white"
              >
                Enroll Now
              </Button>
            )
          )}
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
