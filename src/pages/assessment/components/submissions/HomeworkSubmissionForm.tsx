// import { useState } from 'react';
// import { Button } from '@/components/ui/button';
// import { Input } from '@/components/ui/input';
// import { Label } from '@/components/ui/label';
// import { Textarea } from '@/components/ui/textarea';
// import { Card } from '@/components/ui/card';
// import { Assessment } from '@/types/assessment';
// import { useStudentSubmission } from '@/hooks/useStudentSubmission';
// import { toast } from 'sonner';
// import { Upload, FileText, Type, AlertCircle } from 'lucide-react';

// interface HomeworkSubmissionFormProps {
//   assessment: Assessment;
//   onSubmitSuccess: () => void;
// }

// export function HomeworkSubmissionForm({
//   assessment,
//   onSubmitSuccess,
// }: HomeworkSubmissionFormProps) {
//   const { submitHomework, loading } = useStudentSubmission();
//   const [textAnswer, setTextAnswer] = useState('');
//   const [file, setFile] = useState<File | null>(null);

//   const submissionType = assessment.submission_type || 'both';

//   const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
//     if (e.target.files && e.target.files[0]) {
//       const selectedFile = e.target.files[0];

//       // Check file size (max 10MB for homework)
//       const maxSize = 10 * 1024 * 1024;
//       if (selectedFile.size > maxSize) {
//         toast.error('File size must be less than 10MB');
//         return;
//       }

//       setFile(selectedFile);
//     }
//   };

//   const handleSubmit = async () => {
//     // Validate based on submission type
//     if (submissionType === 'text' && !textAnswer.trim()) {
//       toast.error('Please enter your homework answer');
//       return;
//     }

//     if (submissionType === 'file' && !file) {
//       toast.error('Please upload your homework file');
//       return;
//     }

//     if (submissionType === 'both' && !textAnswer.trim() && !file) {
//       toast.error('Please provide either text answer or file upload');
//       return;
//     }

//     try {
//       await submitHomework(assessment.id, textAnswer, file || undefined);
//       onSubmitSuccess();
//     } catch (error: any) {
//       toast.error(error.message || 'Failed to submit homework');
//     }
//   };

//   return (
//     <div className="space-y-6">
//       {/* Task Details */}
//       {assessment.task_details && (
//         <div className="p-4 bg-gray-50 rounded-lg">
//           <h3 className="font-medium mb-2">Homework Task</h3>
//           <p className="text-sm text-muted-foreground whitespace-pre-line">
//             {assessment.task_details}
//           </p>
//         </div>
//       )}

//       {/* Submission Type Info */}
//       <Card className="p-4">
//         <div className="flex items-start gap-3">
//           <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
//             {submissionType === 'text' && <Type className="w-5 h-5 text-primary" />}
//             {submissionType === 'file' && <Upload className="w-5 h-5 text-primary" />}
//             {submissionType === 'both' && <FileText className="w-5 h-5 text-primary" />}
//           </div>
//           <div>
//             <h4 className="font-medium">Submission Type</h4>
//             <p className="text-sm text-muted-foreground mt-1">
//               {submissionType === 'text' && 'Text Answer Required'}
//               {submissionType === 'file' && 'File Upload Required'}
//               {submissionType === 'both' && 'Text or File (or Both)'}
//             </p>
//           </div>
//         </div>
//       </Card>

//       {/* Text Answer (if allowed) */}
//       {(submissionType === 'text' || submissionType === 'both') && (
//         <div className="space-y-2">
//           <Label htmlFor="textAnswer">
//             Text Answer {submissionType === 'text' && '*'}
//           </Label>
//           <Textarea
//             id="textAnswer"
//             value={textAnswer}
//             onChange={(e) => setTextAnswer(e.target.value)}
//             placeholder="Type your homework answer here..."
//             rows={10}
//             className="resize-none"
//           />
//           <p className="text-xs text-muted-foreground">
//             {textAnswer.length} characters
//           </p>
//         </div>
//       )}

//       {/* File Upload (if allowed) */}
//       {(submissionType === 'file' || submissionType === 'both') && (
//         <div className="space-y-2">
//           <Label htmlFor="file">
//             Upload File {submissionType === 'file' && '*'}
//           </Label>
//           <Input
//             id="file"
//             type="file"
//             onChange={handleFileChange}
//             accept=".pdf,.doc,.docx,.txt,.jpg,.jpeg,.png"
//             className="cursor-pointer"
//           />
//           {file && (
//             <div className="p-3 bg-green-50 border border-green-200 rounded-lg">
//               <p className="text-sm font-medium text-green-900">
//                 {file.name}
//               </p>
//               <p className="text-xs text-green-700 mt-1">
//                 Size: {(file.size / 1024).toFixed(2)} KB • Type: {file.type || 'Unknown'}
//               </p>
//             </div>
//           )}
//           <p className="text-xs text-muted-foreground">
//             Accepted formats: PDF, DOC, DOCX, TXT, JPG, PNG (Max 10MB)
//           </p>
//         </div>
//       )}

//       {/* Due Date Warning */}
//       <div className="p-4 bg-amber-50 border border-amber-200 rounded-lg">
//         <div className="flex items-start gap-2">
//           <AlertCircle className="w-5 h-5 text-amber-600 flex-shrink-0 mt-0.5" />
//           <div>
//             <p className="font-medium text-amber-900">Due Date</p>
//             <p className="text-sm text-amber-800 mt-1">
//               This homework is due on{' '}
//               <span className="font-medium">
//                 {new Date(assessment.due_date).toLocaleString('en-US', {
//                   dateStyle: 'full',
//                   timeStyle: 'short',
//                 })}
//               </span>
//             </p>
//             {new Date(assessment.due_date) < new Date() && (
//               <p className="text-sm text-red-600 font-medium mt-2">
//                 ⚠️ This homework is overdue
//               </p>
//             )}
//           </div>
//         </div>
//       </div>

//       {/* Guidelines */}
//       <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
//         <h4 className="font-medium text-blue-900 mb-2">Submission Guidelines</h4>
//         <ul className="space-y-1 text-sm text-blue-800">
//           <li>• Review your work before submitting</li>
//           <li>• Ensure all required information is included</li>
//           <li>• Check spelling and grammar</li>
//           <li>• Make sure files are properly formatted</li>
//           <li>• Keep a backup copy of your work</li>
//           {submissionType === 'both' && (
//             <li>• You can submit text, file, or both</li>
//           )}
//         </ul>
//       </div>

//       {/* Submit */}
//       <div className="flex justify-end gap-2 pt-4 border-t">
//         <Button variant="outline" onClick={() => window.history.back()}>
//           Cancel
//         </Button>
//         <Button 
//           onClick={handleSubmit} 
//           disabled={
//             loading || 
//             (submissionType === 'text' && !textAnswer.trim()) ||
//             (submissionType === 'file' && !file) ||
//             (submissionType === 'both' && !textAnswer.trim() && !file)
//           }
//         >
//           <Upload className="w-4 h-4 mr-2" />
//           {loading ? 'Submitting...' : 'Submit Homework'}
//         </Button>
//       </div>
//     </div>
//   );
// }
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Assessment } from '@/types/assessment';
import { useStudentSubmission } from '@/hooks/useStudentSubmission';
import { toast } from 'sonner';
import { Upload, File, AlertCircle, Calendar } from 'lucide-react';

interface HomeworkSubmissionFormProps {
  assessment: Assessment;
  onSubmitSuccess: () => void;
}

export function HomeworkSubmissionForm({
  assessment,
  onSubmitSuccess,
}: HomeworkSubmissionFormProps) {
  const { submitHomework, loading } = useStudentSubmission();

  const [file, setFile] = useState<File | null>(null);
  const [textAnswer, setTextAnswer] = useState('');

  const submissionType = assessment.submission_type || 'both';

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const selectedFile = e.target.files[0];
      const maxSize = 10 * 1024 * 1024; // 10MB

      if (selectedFile.size > maxSize) {
        toast.error('File size must be less than 10MB');
        return;
      }

      setFile(selectedFile);
    }
  };

  const handleSubmit = async () => {
    if (submissionType === 'file' && !file) {
      toast.error('Please upload a file');
      return;
    }

    if (submissionType === 'text' && !textAnswer.trim()) {
      toast.error('Please provide a text answer');
      return;
    }

    if (submissionType === 'both' && !file && !textAnswer.trim()) {
      toast.error('Please provide either a file or text answer');
      return;
    }

    try {
      await submitHomework(assessment.id, textAnswer.trim() || undefined, file || undefined);
      onSubmitSuccess();
    } catch (error: any) {
      toast.error(error.message || 'Failed to submit homework');
    }
  };

  const isOverdue = new Date(assessment.due_date) < new Date();

  return (
    <div className="space-y-6">
      {/* Task Details */}
      {assessment.task_details && (
        <Card className="p-5 bg-gray-50 border border-gray-200 shadow-xl rounded-2xl">
          <h3 className="font-semibold text-[#333333] mb-3">Task Details</h3>
          <p className="text-[#666666] whitespace-pre-wrap">{assessment.task_details}</p>
        </Card>
      )}

      {/* Submission Type Info */}
      <Card className="p-5 bg-[#204B62]/5 border border-[#204B62]/20 shadow-xl rounded-2xl">
        <div className="flex items-center gap-2">
          <Badge className="bg-[#204B62] text-white">
            {submissionType === 'text' && 'Text Answer Required'}
            {submissionType === 'file' && 'File Upload Required'}
            {submissionType === 'both' && 'Text or File (or Both)'}
          </Badge>
        </div>
      </Card>

      {/* File Upload (if allowed) */}
      {(submissionType === 'file' || submissionType === 'both') && (
        <Card className="p-6 bg-gray-50 border border-gray-200 shadow-xl rounded-2xl">
          <Label className="text-[#333333] font-semibold text-lg mb-4 block">
            Upload File {submissionType === 'file' && '*'}
          </Label>
          <div className="space-y-4">
            <Input
              type="file"
              onChange={handleFileChange}
              accept=".pdf,.doc,.docx,.txt,.jpg,.jpeg,.png"
              className="bg-white border-gray-200 focus:border-[#00843D] transition-all shadow-lg rounded-xl file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:bg-gradient-to-r file:from-[#00843D] file:to-[#00662F] file:text-white file:cursor-pointer hover:file:opacity-90"
            />
            {file && (
              <Card className="p-4 bg-[#00843D]/5 border border-[#00843D]/20 shadow-xl rounded-xl">
                <div className="flex items-center gap-3">
                  <File className="w-5 h-5 text-[#00843D]" />
                  <div className="flex-1">
                    <p className="font-medium text-[#00843D]">{file.name}</p>
                    <p className="text-sm text-[#00843D]/80">
                      Size: {(file.size / 1024).toFixed(2)} KB • Type: {file.type || 'Unknown'}
                    </p>
                  </div>
                </div>
              </Card>
            )}
            <p className="text-sm text-[#666666]">
              Accepted formats: PDF, DOC, DOCX, TXT, JPG, PNG (Max 10MB)
            </p>
          </div>
        </Card>
      )}

      {/* Text Answer (if allowed) */}
      {(submissionType === 'text' || submissionType === 'both') && (
        <Card className="p-6 bg-gray-50 border border-gray-200 shadow-xl rounded-2xl">
          <Label className="text-[#333333] font-semibold text-lg mb-4 block">
            Text Answer {submissionType === 'text' && '*'}
          </Label>
          <Textarea
            value={textAnswer}
            onChange={(e) => setTextAnswer(e.target.value)}
            placeholder="Write your answer here..."
            rows={6}
            className="bg-white border-gray-200 focus:border-[#00843D] transition-all shadow-lg rounded-xl"
          />
        </Card>
      )}

      {/* Due Date Warning */}
      <Card className={`p-5 ${isOverdue ? 'bg-[#7E0B0B]/5 border-[#7E0B0B]/20' : 'bg-[#C2922E]/5 border-[#C2922E]/20'} shadow-xl rounded-2xl`}>
        <div className="flex items-start gap-3">
          <Calendar className={`w-5 h-5 ${isOverdue ? 'text-[#7E0B0B]' : 'text-[#C2922E]'} mt-0.5`} />
          <div>
            <h3 className={`font-semibold ${isOverdue ? 'text-[#7E0B0B]' : 'text-[#8B671F]'} mb-1`}>Due Date</h3>
            <p className={isOverdue ? 'text-[#7E0B0B]/80' : 'text-[#8B671F]/80'}>
              This homework is due on{' '}
              {new Date(assessment.due_date).toLocaleString('en-US', {
                dateStyle: 'full',
                timeStyle: 'short',
              })}
            </p>
            {isOverdue && (
              <div className="flex items-center gap-2 mt-2 text-[#7E0B0B] font-semibold">
                <AlertCircle className="w-4 h-4" />
                ⚠️ This homework is overdue
              </div>
            )}
          </div>
        </div>
      </Card>

      {/* Submit */}
      <div className="flex gap-3 pt-4">
        <Button
          variant="outline"
          onClick={() => window.history.back()}
          className="flex-1 border-gray-200 bg-white hover:bg-gray-50 rounded-xl shadow-lg"
        >
          Cancel
        </Button>
        <Button
          onClick={handleSubmit}
          disabled={loading}
          className="flex-1 bg-gradient-to-r from-[#00843D] to-[#00662F] hover:from-[#00662F] hover:to-[#00843D] text-white shadow-lg rounded-xl"
        >
          {loading ? 'Submitting...' : 'Submit Homework'}
        </Button>
      </div>
    </div>
  );
}
