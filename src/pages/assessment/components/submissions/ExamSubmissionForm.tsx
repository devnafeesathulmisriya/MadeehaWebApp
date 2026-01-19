// import { useState } from 'react';
// import { Button } from '@/components/ui/button';
// import { Input } from '@/components/ui/input';
// import { Label } from '@/components/ui/label';
// import { Textarea } from '@/components/ui/textarea';
// import { Assessment } from '@/types/assessment';
// import { useStudentSubmission } from '@/hooks/useStudentSubmission';
// import { toast } from 'sonner';
// import { Download, Upload } from 'lucide-react';

// interface ExamSubmissionFormProps {
//   assessment: Assessment;
//   onSubmitSuccess: () => void;
// }

// export function ExamSubmissionForm({
//   assessment,
//   onSubmitSuccess,
// }: ExamSubmissionFormProps) {
//   const { submitFileAssessment, loading } = useStudentSubmission();
//   const [file, setFile] = useState<File | null>(null);
//   const [textAnswer, setTextAnswer] = useState('');

//   const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
//     if (e.target.files && e.target.files[0]) {
//       setFile(e.target.files[0]);
//     }
//   };

//   const handleSubmit = async () => {
//     if (!file) {
//       toast.error('Please upload your exam file');
//       return;
//     }

//     try {
//       await submitFileAssessment(assessment.id, file, textAnswer);
//       onSubmitSuccess();
//     } catch (error: any) {
//       toast.error(error.message || 'Failed to submit exam');
//     }
//   };

//   return (
//     <div className="space-y-6">
//       {/* Instructions */}
//       {assessment.instructions && (
//         <div className="p-4 bg-gray-50 rounded-lg">
//           <h3 className="font-medium mb-2">Instructions</h3>
//           <p className="text-sm text-muted-foreground">{assessment.instructions}</p>
//         </div>
//       )}

//       {/* Download Exam Paper */}
//       {assessment.exam_file_url && (
//         <div className="p-4 border rounded-lg">
//           <Label className="mb-2 block">Exam Paper</Label>
//           <Button variant="outline" asChild>
//             <a href={assessment.exam_file_url} download target="_blank" rel="noopener noreferrer">
//               <Download className="w-4 h-4 mr-2" />
//               Download Exam Paper
//             </a>
//           </Button>
//         </div>
//       )}

//       {/* Upload Answer */}
//       <div className="space-y-2">
//         <Label>Upload Your Answer File *</Label>
//         <Input
//           type="file"
//           onChange={handleFileChange}
//           accept=".pdf,.doc,.docx"
//         />
//         {file && (
//           <p className="text-sm text-muted-foreground">
//             Selected: {file.name} ({(file.size / 1024).toFixed(2)} KB)
//           </p>
//         )}
//       </div>

//       {/* Optional Text Answer */}
//       <div className="space-y-2">
//         <Label>Additional Notes (Optional)</Label>
//         <Textarea
//           value={textAnswer}
//           onChange={(e) => setTextAnswer(e.target.value)}
//           placeholder="Add any additional notes or explanations..."
//           rows={4}
//         />
//       </div>

//       {/* Submit */}
//       <div className="flex justify-end gap-2 pt-4 border-t">
//         <Button variant="outline" onClick={() => window.history.back()}>
//           Cancel
//         </Button>
//         <Button onClick={handleSubmit} disabled={loading || !file}>
//           <Upload className="w-4 h-4 mr-2" />
//           {loading ? 'Submitting...' : 'Submit Exam'}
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
import { Assessment } from '@/types/assessment';
import { useStudentSubmission } from '@/hooks/useStudentSubmission';
import { toast } from 'sonner';
import { Download, Upload, File } from 'lucide-react';

interface ExamSubmissionFormProps {
  assessment: Assessment;
  onSubmitSuccess: () => void;
}

export function ExamSubmissionForm({
  assessment,
  onSubmitSuccess,
}: ExamSubmissionFormProps) {
  const { submitFileAssessment, loading } = useStudentSubmission();
  const [file, setFile] = useState<File | null>(null);
  const [textAnswer, setTextAnswer] = useState('');

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setFile(e.target.files[0]);
    }
  };

  const handleSubmit = async () => {
    if (!file) {
      toast.error('Please upload your exam file');
      return;
    }

    try {
      await submitFileAssessment(assessment.id, file, textAnswer);
      onSubmitSuccess();
    } catch (error: any) {
      toast.error(error.message || 'Failed to submit exam');
    }
  };

  return (
    <div className="space-y-6">
      {/* Instructions */}
      {assessment.instructions && (
        <Card className="p-5 bg-gray-50 border border-gray-200 shadow-xl rounded-2xl">
          <h3 className="font-semibold text-[#333333] mb-3">Instructions</h3>
          <p className="text-[#666666] whitespace-pre-wrap">{assessment.instructions}</p>
        </Card>
      )}

      {/* Download Exam Paper */}
      {assessment.exam_file_url && (
        <Card className="p-5 bg-[#7E0B0B]/5 border border-[#7E0B0B]/20 shadow-xl rounded-2xl">
          <h3 className="font-semibold text-[#7E0B0B] mb-3">Exam Paper</h3>
          <Button
            asChild
            className="bg-gradient-to-r from-[#7E0B0B] to-[#5C0808] hover:from-[#5C0808] hover:to-[#7E0B0B] text-white shadow-lg"
          >
            <a href={assessment.exam_file_url} target="_blank" rel="noopener noreferrer">
              <Download className="w-4 h-4 mr-2" />
              Download Exam Paper
            </a>
          </Button>
        </Card>
      )}

      {/* Upload Answer */}
      <Card className="p-6 bg-gray-50 border border-gray-200 shadow-xl rounded-2xl">
        <Label className="text-[#333333] font-semibold text-lg mb-4 block">
          Upload Your Answer File *
        </Label>
        <div className="space-y-4">
          <Input
            type="file"
            onChange={handleFileChange}
            className="bg-white border-gray-200 focus:border-[#00843D] transition-all shadow-lg rounded-xl file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:bg-gradient-to-r file:from-[#00843D] file:to-[#00662F] file:text-white file:cursor-pointer hover:file:opacity-90"
          />
          {file && (
            <Card className="p-4 bg-[#00843D]/5 border border-[#00843D]/20 shadow-xl rounded-xl">
              <div className="flex items-center gap-3">
                <File className="w-5 h-5 text-[#00843D]" />
                <div className="flex-1">
                  <p className="font-medium text-[#00843D]">{file.name}</p>
                  <p className="text-sm text-[#00843D]/80">
                    Selected: {file.name} ({(file.size / 1024).toFixed(2)} KB)
                  </p>
                </div>
              </div>
            </Card>
          )}
        </div>
      </Card>

      {/* Optional Text Answer */}
      <Card className="p-6 bg-gray-50 border border-gray-200 shadow-xl rounded-2xl">
        <Label className="text-[#333333] font-semibold text-lg mb-4 block">
          Additional Notes (Optional)
        </Label>
        <Textarea
          value={textAnswer}
          onChange={(e) => setTextAnswer(e.target.value)}
          placeholder="Add any additional notes or explanations..."
          rows={4}
          className="bg-white border-gray-200 focus:border-[#00843D] transition-all shadow-lg rounded-xl"
        />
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
          disabled={loading || !file}
          className="flex-1 bg-gradient-to-r from-[#00843D] to-[#00662F] hover:from-[#00662F] hover:to-[#00843D] text-white shadow-lg rounded-xl"
        >
          {loading ? 'Submitting...' : 'Submit Exam'}
        </Button>
      </div>
    </div>
  );
}
