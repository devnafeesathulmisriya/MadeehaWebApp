// ViewAssessmentDialog.tsx
import { useEffect, useState } from 'react';
import { FileText, Clock, Calendar } from 'lucide-react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card } from '@/components/ui/card';
import { useAssessment } from '../../../hooks/useAssessment';
import { Assessment } from '../../../types/assessment';
import { toast } from 'sonner';

interface ViewAssessmentDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  assessmentId: string;
}

export function ViewAssessmentDialog({
  open,
  onOpenChange,
  assessmentId,
}: ViewAssessmentDialogProps) {
  const { fetchAssessment, publishAssessment, loading } = useAssessment();
  const [assessment, setAssessment] = useState<Assessment | null>(null);

  useEffect(() => {
    if (open && assessmentId) {
      loadAssessment();
    }
  }, [open, assessmentId]);

  const loadAssessment = async () => {
    try {
      const data = await fetchAssessment(assessmentId);
      setAssessment(data);
    } catch (error) {
      toast.error('Failed to load assessment');
    }
  };

  const handlePublish = async () => {
    if (!assessment) return;

    try {
      await publishAssessment(assessment.id);
      toast.success('Assessment published successfully');
      onOpenChange(false);
    } catch (error) {
      toast.error('Failed to publish assessment');
    }
  };

  if (!assessment) {
    return null;
  }

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'quiz':
        return 'bg-[#204B62]/10 text-[#204B62]';
      case 'exam':
        return 'bg-[#7E0B0B]/10 text-[#7E0B0B]';
      case 'assignment':
        return 'bg-[#00843D]/10 text-[#00843D]';
      case 'recitation':
        return 'bg-[#204B62]/10 text-[#204B62]';
      case 'homework':
        return 'bg-[#C2922E]/10 text-[#C2922E]';
      default:
        return 'bg-gray-100 text-gray-700';
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto bg-white border border-gray-200 shadow-2xl rounded-3xl">
        <DialogHeader>
          <div className="flex items-center justify-between gap-3">
            <DialogTitle className="text-2xl font-bold text-[#333333]">
              {assessment.title}
            </DialogTitle>
            <Badge className={`${getTypeColor(assessment.type)} text-xs px-3 py-1 rounded-full`}>
              {assessment.type.toUpperCase()}
            </Badge>
          </div>
        </DialogHeader>

        <div className="space-y-6 mt-2">
          {/* Basic Info */}
          <Card className="p-4 bg-gray-50 border border-gray-200 rounded-2xl shadow-sm">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
              <div>
                <div className="text-xs text-[#666666] mb-1">Course</div>
                <div className="font-medium text-[#333333]">
                  {assessment.course_title}
                </div>
              </div>
              <div>
                <div className="text-xs text-[#666666] mb-1">Batch</div>
                <div className="font-medium text-[#333333]">
                  {assessment.batch_name}
                </div>
              </div>
              <div>
                <div className="text-xs text-[#666666] mb-1">Total Marks</div>
                <div className="font-medium text-[#333333]">
                  {assessment.total_marks}
                </div>
              </div>
              <div>
                <div className="text-xs text-[#666666] mb-1">Status</div>
                <div className="font-medium capitalize text-[#333333]">
                  {assessment.status}
                </div>
              </div>
            </div>
          </Card>

          {/* Description */}
          {assessment.description && (
            <div className="space-y-2">
              <h3 className="font-semibold text-[#333333]">Description</h3>
              <p className="text-sm text-[#555555] leading-relaxed">
                {assessment.description}
              </p>
            </div>
          )}

          {/* Timeline */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {assessment.duration_minutes && (
              <Card className="p-4 bg-gray-50 border border-gray-200 rounded-2xl">
                <div className="flex items-center gap-2 text-xs text-[#666666] mb-1">
                  <Clock className="w-4 h-4" />
                  Duration
                </div>
                <div className="font-medium text-[#333333]">
                  {assessment.duration_minutes} minutes
                </div>
              </Card>
            )}
            <Card className="p-4 bg-white/60 backdrop-blur border border-white/40 rounded-2xl">
              <div className="flex items-center gap-2 text-xs text-[#666666] mb-1">
                <Calendar className="w-4 h-4" />
                Due Date
              </div>
              <div className="font-medium text-[#333333]">
                {new Date(assessment.due_date).toLocaleString()}
              </div>
            </Card>
          </div>

          {/* Instructions */}
          {assessment.instructions && (
            <div className="space-y-2">
              <h3 className="font-semibold text-[#333333]">Instructions</h3>
              <Card className="p-4 bg-[#204B62]/5 border border-[#204B62]/10 rounded-2xl">
                <p className="text-sm text-[#24415a] whitespace-pre-wrap">
                  {assessment.instructions}
                </p>
              </Card>
            </div>
          )}

          {/* Quiz Questions */}
          {assessment.type === 'quiz' && assessment.questions && (
            <div className="space-y-3">
              <h3 className="font-semibold text-[#333333]">Questions</h3>
              <div className="space-y-3">
                {assessment.questions.questions?.map((q: any, index: number) => (
                  <Card
                    key={q.id}
                    className="p-4 bg-gray-50 border border-gray-200 rounded-2xl"
                  >
                    <div className="flex items-start justify-between mb-2">
                      <div className="font-medium text-[#333333]">
                        Question {index + 1}
                      </div>
                      <Badge variant="outline" className="border-[#00843D]/40 text-[#00843D]">
                        {q.marks} marks
                      </Badge>
                    </div>
                    <p className="text-sm text-[#444444] mb-2">{q.question}</p>
                    {q.options && (
                      <div className="space-y-1 ml-4">
                        {q.options.map((opt: string, i: number) => (
                          <div key={i} className="flex items-center gap-2 text-sm">
                            <span
                              className={
                                q.correctAnswer === i
                                  ? 'text-[#00843D] font-medium'
                                  : 'text-[#555555]'
                              }
                            >
                              {String.fromCharCode(65 + i)}. {opt}
                              {q.correctAnswer === i && ' ✓'}
                            </span>
                          </div>
                        ))}
                      </div>
                    )}
                  </Card>
                ))}
              </div>
            </div>
          )}

          {/* Exam File */}
          {assessment.type === 'exam' && assessment.exam_file_url && (
            <div className="space-y-2">
              <h3 className="font-semibold text-[#333333]">Exam Paper</h3>
              <Card className="p-4 bg-gray-50 border border-gray-200 rounded-2xl">
                <Button
                  asChild
                  variant="outline"
                  className="border-[#870A5A]/40 text-[#870A5A] hover:bg-gradient-to-r hover:from-[#870A5A] hover:to-[#a30d6f] hover:text-white"
                >
                  <a
                    href={assessment.exam_file_url}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <FileText className="w-4 h-4 mr-2" />
                    Download Exam Paper
                  </a>
                </Button>
              </Card>
            </div>
          )}

          {/* Assignment Formats */}
          {assessment.type === 'assignment' && assessment.allowed_formats && (
            <div className="space-y-2">
              <h3 className="font-semibold text-[#333333]">
                Allowed File Formats
              </h3>
              <div className="flex flex-wrap gap-2">
                {assessment.allowed_formats.map((format) => (
                  <Badge
                    key={format}
                    variant="outline"
                    className="border-gray-200 bg-gray-50 text-[#333333]"
                  >
                    {format.toUpperCase()}
                  </Badge>
                ))}
              </div>
            </div>
          )}

          {/* Recitation Criteria */}
          {assessment.type === 'recitation' && assessment.evaluation_criteria && (
            <div className="space-y-2">
              <h3 className="font-semibold text-[#333333]">
                Evaluation Criteria
              </h3>
              <div className="space-y-2">
                {assessment.evaluation_criteria.criteria?.map((criterion: any) => (
                  <Card
                    key={criterion.id}
                    className="p-3 bg-gray-50 border border-gray-200 rounded-2xl"
                  >
                    <div className="flex items-center justify-between gap-3">
                      <div>
                        <div className="font-medium text-[#333333]">
                          {criterion.name}
                        </div>
                        {criterion.description && (
                          <div className="text-sm text-[#666666]">
                            {criterion.description}
                          </div>
                        )}
                      </div>
                      <Badge
                        variant="outline"
                        className="border-[#00843D]/40 text-[#00843D]"
                      >
                        {criterion.marks} marks
                      </Badge>
                    </div>
                  </Card>
                ))}
              </div>
            </div>
          )}

          {/* Homework Task */}
          {assessment.type === 'homework' && assessment.task_details && (
            <div className="space-y-2">
              <h3 className="font-semibold text-[#333333]">Task Details</h3>
              <Card className="p-4 bg-[#C2922E]/5 border border-[#C2922E]/10 rounded-2xl">
                <p className="text-sm text-[#7a5a1a] whitespace-pre-wrap">
                  {assessment.task_details}
                </p>
              </Card>
            </div>
          )}

          {/* Actions */}
          <div className="flex justify-end gap-3 pt-4 border-t border-white/40">
            {assessment.status === 'draft' && (
              <Button
                onClick={handlePublish}
                disabled={loading}
                className="bg-gradient-to-r from-[#00843D] to-[#00662F] hover:from-[#00662F] hover:to-[#00843D] text-white shadow-lg"
              >
                {loading ? 'Publishing...' : 'Publish Assessment'}
              </Button>
            )}
            <Button
              variant="outline"
              onClick={() => onOpenChange(false)}
              className="border-gray-200 bg-gray-50 hover:bg-gray-100"
            >
              Close
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
