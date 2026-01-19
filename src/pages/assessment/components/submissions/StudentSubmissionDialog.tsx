// import { useState, useEffect } from 'react';
// import {
//   Dialog,
//   DialogContent,
//   DialogHeader,
//   DialogTitle,
//   DialogDescription,
// } from '@/components/ui/dialog';
// import { Button } from '@/components/ui/button';
// import { useStudentSubmission } from '@/hooks/useStudentSubmission';
// import { Assessment, Submission } from '@/types/assessment';
// import { toast } from 'sonner';
// import { QuizSubmissionForm } from './QuizSubmissionForm';
// import { ExamSubmissionForm } from './ExamSubmissionForm';
// import { AssignmentSubmissionForm } from './AssignmentSubmissionForm';
// import { RecitationSubmissionForm } from './RecitationSubmissionForm';
// import { HomeworkSubmissionForm } from './HomeworkSubmissionForm';
// import { SubmissionResult } from './SubmissionResult';

// interface StudentSubmissionDialogProps {
//   open: boolean;
//   onOpenChange: (open: boolean) => void;
//   assessmentId: string;
//   onSubmitSuccess: () => void;
// }

// export function StudentSubmissionDialog({
//   open,
//   onOpenChange,
//   assessmentId,
//   onSubmitSuccess,
// }: StudentSubmissionDialogProps) {
//   const { fetchAssessmentWithSubmission, loading } = useStudentSubmission();
//   const [assessment, setAssessment] = useState<Assessment | null>(null);
//   const [submission, setSubmission] = useState<Submission | null>(null);

//   useEffect(() => {
//     if (open && assessmentId) {
//       loadData();
//     }
//   }, [open, assessmentId]);

//   const loadData = async () => {
//     try {
//       const { assessment: assessmentData, submission: submissionData } =
//         await fetchAssessmentWithSubmission(assessmentId);
//       setAssessment(assessmentData);
//       setSubmission(submissionData);
//     } catch (error: any) {
//       toast.error('Failed to load assessment');
//       onOpenChange(false);
//     }
//   };

//   const handleSubmitSuccess = () => {
//     toast.success('Submission successful!');
//     onSubmitSuccess();
//   };

//   if (loading || !assessment) {
//     return (
//       <Dialog open={open} onOpenChange={onOpenChange}>
//         <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
//           <div className="flex items-center justify-center h-64">
//             <div className="text-lg">Loading...</div>
//           </div>
//         </DialogContent>
//       </Dialog>
//     );
//   }

//   // If already submitted, show results
//   if (submission) {
//     return (
//       <Dialog open={open} onOpenChange={onOpenChange}>
//         <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
//           <DialogHeader>
//             <DialogTitle>{assessment.title}</DialogTitle>
//             <DialogDescription>Submission Details</DialogDescription>
//           </DialogHeader>
//           <SubmissionResult assessment={assessment} submission={submission} />
//         </DialogContent>
//       </Dialog>
//     );
//   }

//   // Render appropriate submission form based on type
//   const renderSubmissionForm = () => {
//     switch (assessment.type) {
//       case 'quiz':
//         return (
//           <QuizSubmissionForm
//             assessment={assessment}
//             onSubmitSuccess={handleSubmitSuccess}
//           />
//         );
//       case 'exam':
//         return (
//           <ExamSubmissionForm
//             assessment={assessment}
//             onSubmitSuccess={handleSubmitSuccess}
//           />
//         );
//       case 'assignment':
//         return (
//           <AssignmentSubmissionForm
//             assessment={assessment}
//             onSubmitSuccess={handleSubmitSuccess}
//           />
//         );
//       case 'recitation':
//         return (
//           <RecitationSubmissionForm
//             assessment={assessment}
//             onSubmitSuccess={handleSubmitSuccess}
//           />
//         );
//       case 'homework':
//         return (
//           <HomeworkSubmissionForm
//             assessment={assessment}
//             onSubmitSuccess={handleSubmitSuccess}
//           />
//         );
//       default:
//         return <div>Unsupported assessment type</div>;
//     }
//   };

//   return (
//     <Dialog open={open} onOpenChange={onOpenChange}>
//       <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
//         <DialogHeader>
//           <DialogTitle>{assessment.title}</DialogTitle>
//           <DialogDescription>
//             {assessment.course_title} • {assessment.batch_name}
//           </DialogDescription>
//         </DialogHeader>
//         {renderSubmissionForm()}
//       </DialogContent>
//     </Dialog>
//   );
// }
import { useState, useEffect } from 'react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { useStudentSubmission } from '@/hooks/useStudentSubmission';
import { Assessment, Submission } from '@/types/assessment';
import { toast } from 'sonner';
import { QuizSubmissionForm } from './QuizSubmissionForm';
import { ExamSubmissionForm } from './ExamSubmissionForm';
import { AssignmentSubmissionForm } from './AssignmentSubmissionForm';
import { RecitationSubmissionForm } from './RecitationSubmissionForm';
import { HomeworkSubmissionForm } from './HomeworkSubmissionForm';
import { SubmissionResult } from './SubmissionResult';
import { Loader2 } from 'lucide-react';

interface StudentSubmissionDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  assessmentId: string;
  onSubmitSuccess: () => void;
}

export function StudentSubmissionDialog({
  open,
  onOpenChange,
  assessmentId,
  onSubmitSuccess,
}: StudentSubmissionDialogProps) {
  const { fetchAssessmentWithSubmission, loading } = useStudentSubmission();
  const [assessment, setAssessment] = useState<Assessment | null>(null);
  const [submission, setSubmission] = useState<Submission | null>(null);

  useEffect(() => {
    if (open && assessmentId) {
      loadData();
    }
  }, [open, assessmentId]);

  const loadData = async () => {
    try {
      const { assessment: assessmentData, submission: submissionData } =
        await fetchAssessmentWithSubmission(assessmentId);
      setAssessment(assessmentData);
      setSubmission(submissionData);
    } catch (error: any) {
      toast.error('Failed to load assessment');
      onOpenChange(false);
    }
  };

  const handleSubmitSuccess = () => {
    toast.success('Submission successful!');
    onSubmitSuccess();
  };

  if (loading || !assessment) {
    return (
      <Dialog open={open} onOpenChange={onOpenChange}>
        <DialogContent className="bg-white/95 backdrop-blur-xl border-gray-200">
          <div className="flex items-center justify-center py-12">
            <Loader2 className="w-8 h-8 animate-spin text-[#00843D]" />
            <span className="ml-3 text-[#666666]">Loading...</span>
          </div>
        </DialogContent>
      </Dialog>
    );
  }

  // If already submitted, show results
  if (submission) {
    return (
      <Dialog open={open} onOpenChange={onOpenChange}>
        <DialogContent className="max-w-3xl bg-white/95 backdrop-blur-xl border-gray-200">
          <DialogHeader>
            <DialogTitle className="text-2xl font-bold text-[#333333]">{assessment.title}</DialogTitle>
            <DialogDescription className="text-[#666666]">Submission Details</DialogDescription>
          </DialogHeader>
          <SubmissionResult assessment={assessment} submission={submission} />
        </DialogContent>
      </Dialog>
    );
  }

  // Render appropriate submission form based on type
  const renderSubmissionForm = () => {
    switch (assessment.type) {
      case 'quiz':
        return (
          <QuizSubmissionForm
            assessment={assessment}
            onSubmitSuccess={handleSubmitSuccess}
          />
        );
      case 'exam':
        return (
          <ExamSubmissionForm
            assessment={assessment}
            onSubmitSuccess={handleSubmitSuccess}
          />
        );
      case 'assignment':
        return (
          <AssignmentSubmissionForm
            assessment={assessment}
            onSubmitSuccess={handleSubmitSuccess}
          />
        );
      case 'recitation':
        return (
          <RecitationSubmissionForm
            assessment={assessment}
            onSubmitSuccess={handleSubmitSuccess}
          />
        );
      case 'homework':
        return (
          <HomeworkSubmissionForm
            assessment={assessment}
            onSubmitSuccess={handleSubmitSuccess}
          />
        );
      default:
        return <div className="text-center text-[#666666] py-8">Unsupported assessment type</div>;
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto bg-white/95 backdrop-blur-xl border-gray-200">
        <DialogHeader>
          <DialogTitle className="text-2xl font-bold text-[#333333]">{assessment.title}</DialogTitle>
          <DialogDescription className="text-[#666666]">
            {assessment.course_title} • {assessment.batch_name}
          </DialogDescription>
        </DialogHeader>
        {renderSubmissionForm()}
      </DialogContent>
    </Dialog>
  );
}
