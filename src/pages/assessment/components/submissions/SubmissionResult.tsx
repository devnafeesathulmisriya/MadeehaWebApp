import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';
import { FileText, AlertCircle, ExternalLink, CheckCircle, Clock } from 'lucide-react';
import { toast } from 'sonner';
import { supabase } from '@/lib/supabaseClient';
import { Assessment, Submission } from '@/types/assessment';


// Add the missing interface
interface SubmissionResultProps {
  assessment: Assessment;
  submission: Submission;
  onUpdate?: () => void; // Optional callback to refresh data
}


export function SubmissionResult({ assessment, submission, onUpdate }: SubmissionResultProps) {
  const isGraded = submission.status === 'graded';
  const [showRevaluationForm, setShowRevaluationForm] = useState(false);
  const [revaluationReason, setRevaluationReason] = useState('');
  const [loading, setLoading] = useState(false);


  const handleRevaluationRequest = async () => {
    if (!revaluationReason.trim()) {
      toast.error('Please provide a reason for revaluation');
      return;
    }


    setLoading(true);


    try {
      const { error } = await supabase
        .from('submissions')
        .update({
          revaluation_requested: true,
          revaluation_reason: revaluationReason.trim(),
          revaluation_status: 'pending',
          revaluation_requested_at: new Date().toISOString(),
          updated_at: new Date().toISOString(),
        })
        .eq('id', submission.id);


      if (error) {
        console.error('Revaluation request error:', error);
        throw new Error(error.message);
      }


      toast.success('Revaluation request submitted successfully');
      setShowRevaluationForm(false);
      setRevaluationReason('');

      // Call the optional callback to refresh data
      if (onUpdate) {
        onUpdate();
      }
    } catch (error: any) {
      console.error('Error submitting revaluation:', error);
      toast.error(error.message || 'Failed to submit revaluation request');
    } finally {
      setLoading(false);
    }
  };


  return (
    <div className="space-y-6">
      <div className="flex items-center gap-2">
        <CheckCircle className="h-5 w-5 text-[#00843D]" />
        <h3 className="text-lg font-semibold text-[#333333]">Submission Successful</h3>
      </div>


      <p className="text-sm text-muted-foreground">
        Submitted on {new Date(submission.submitted_at).toLocaleString()}
      </p>


      {isGraded ? (
        <div className="space-y-4">
          <div className="p-6 bg-[#00843D]/5 rounded-lg border border-[#00843D]/20">
            <h4 className="text-sm font-medium text-[#00843D]/80 mb-2">Your Score</h4>
            <div className="flex items-baseline gap-2">
              <span className="text-4xl font-bold text-[#00843D]">
                {submission.marks_obtained}/{assessment.total_marks}
              </span>
              <span className="text-2xl font-semibold text-muted-foreground">
                ({((submission.marks_obtained! / assessment.total_marks) * 100).toFixed(1)}%)
              </span>
            </div>
          </div>


          {submission.feedback && (
            <div className="space-y-2">
              <h4 className="font-medium">Teacher's Feedback</h4>
              <p className="text-sm text-muted-foreground p-4 bg-muted rounded-lg">
                {submission.feedback}
              </p>
            </div>
          )}


          {/* Marked Paper Download */}
          {submission.marked_paper_url && (
            <div className="space-y-2">
              <h4 className="font-medium">Marked Paper</h4>
              <a
                href={submission.marked_paper_url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 p-4 border-2 border-dashed border-[#00843D]/30 rounded-lg hover:bg-[#00843D]/5 hover:border-[#00843D]/50 transition-all"
              >
                <FileText className="h-5 w-5 text-[#00843D]" />
                <span className="font-medium text-[#00843D]">Download Marked Paper</span>
                <ExternalLink className="h-4 w-4 ml-auto text-[#00843D]" />
              </a>
            </div>
          )}


          {/* Revaluation Section */}
          {!submission.revaluation_requested ? (
            <div className="space-y-3">
              {!showRevaluationForm ? (
                <Button
                  variant="outline"
                  onClick={() => setShowRevaluationForm(true)}
                  className="w-full"
                >
                  <AlertCircle className="h-4 w-4 mr-2" />
                  Request Revaluation
                </Button>
              ) : (
                <div className="space-y-3 p-4 border rounded-lg">
                  <h4 className="font-medium">Request Revaluation</h4>
                  <Textarea
                    placeholder="Please describe which questions or sections you believe need to be re-checked..."
                    value={revaluationReason}
                    onChange={(e) => setRevaluationReason(e.target.value)}
                    rows={4}
                  />
                  <div className="flex gap-2">
                    <Button
                      onClick={handleRevaluationRequest}
                      disabled={loading || !revaluationReason.trim()}
                      className="flex-1"
                    >
                      {loading ? 'Submitting...' : 'Submit Request'}
                    </Button>
                    <Button
                      variant="outline"
                      onClick={() => {
                        setShowRevaluationForm(false);
                        setRevaluationReason('');
                      }}
                      disabled={loading}
                    >
                      Cancel
                    </Button>
                  </div>
                </div>
              )}
            </div>
          ) : (
            <div className="p-4 bg-[#C2922E]/5 border border-[#C2922E]/20 rounded-lg space-y-2">
              <div className="flex items-center gap-2">
                <AlertCircle className="h-4 w-4 text-[#C2922E]" />
                <span className="font-medium text-[#8B671F]">Revaluation Status</span>
                <Badge
                  variant={
                    submission.revaluation_status === 'pending'
                      ? 'warning'
                      : submission.revaluation_status === 'reviewed'
                        ? 'success'
                        : 'destructive'
                  }
                  className="ml-auto"
                >
                  {submission.revaluation_status}
                </Badge>
              </div>
              <div className="text-sm text-[#8B671F]">
                <strong>Your Request:</strong>
                <p className="mt-1">{submission.revaluation_reason}</p>
                <p className="text-xs text-[#C2922E] mt-2">
                  Submitted on: {submission.revaluation_requested_at
                    ? new Date(submission.revaluation_requested_at).toLocaleString()
                    : 'N/A'}
                </p>
              </div>
            </div>
          )}
        </div>
      ) : (
        <div className="flex items-center gap-2 p-4 bg-[#204B62]/5 border border-[#204B62]/20 rounded-lg">
          <Clock className="h-5 w-5 text-[#204B62]" />
          <div>
            <h4 className="font-medium text-[#204B62]">Grading Pending</h4>
            <p className="text-sm text-[#204B62]/80">Your teacher will grade this assessment soon</p>
          </div>
        </div>
      )}
    </div>
  );
}
