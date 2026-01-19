// import { useState } from 'react';
// import { Button } from '@/components/ui/button';
// import { Input } from '@/components/ui/input';
// import { Label } from '@/components/ui/label';
// import { Card } from '@/components/ui/card';
// import { Assessment } from '@/types/assessment';
// import { useStudentSubmission } from '@/hooks/useStudentSubmission';
// import { toast } from 'sonner';
// import { Upload, Mic, Video, AlertCircle } from 'lucide-react';

// interface RecitationSubmissionFormProps {
//   assessment: Assessment;
//   onSubmitSuccess: () => void;
// }

// export function RecitationSubmissionForm({
//   assessment,
//   onSubmitSuccess,
// }: RecitationSubmissionFormProps) {
//   const { submitRecitation, loading } = useStudentSubmission();
//   const [recording, setRecording] = useState<File | null>(null);
//   const [isRecording, setIsRecording] = useState(false);

//   const criteria = assessment.evaluation_criteria?.criteria || [];

//   const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
//     if (e.target.files && e.target.files[0]) {
//       const file = e.target.files[0];

//       // Validate file type (audio or video)
//       const validTypes = [
//         'audio/mpeg',
//         'audio/mp3',
//         'audio/wav',
//         'audio/ogg',
//         'audio/webm',
//         'video/mp4',
//         'video/webm',
//         'video/ogg',
//       ];

//       if (!validTypes.includes(file.type)) {
//         toast.error('Please upload a valid audio or video file');
//         return;
//       }

//       // Check file size (max 50MB)
//       const maxSize = 50 * 1024 * 1024;
//       if (file.size > maxSize) {
//         toast.error('File size must be less than 50MB');
//         return;
//       }

//       setRecording(file);
//     }
//   };

//   const handleSubmit = async () => {
//     if (!recording) {
//       toast.error('Please upload your recitation recording');
//       return;
//     }

//     try {
//       await submitRecitation(assessment.id, recording);
//       onSubmitSuccess();
//     } catch (error: any) {
//       toast.error(error.message || 'Failed to submit recitation');
//     }
//   };

//   return (
//     <div className="space-y-6">
//       {/* Instructions */}
//       {assessment.instructions && (
//         <div className="p-4 bg-gray-50 rounded-lg">
//           <h3 className="font-medium mb-2">Instructions</h3>
//           <p className="text-sm text-muted-foreground whitespace-pre-line">
//             {assessment.instructions}
//           </p>
//         </div>
//       )}

//       {/* Evaluation Criteria */}
//       {criteria.length > 0 && (
//         <div className="space-y-3">
//           <h3 className="font-medium">Evaluation Criteria</h3>
//           <div className="grid gap-3">
//             {criteria.map((criterion) => (
//               <Card key={criterion.id} className="p-4">
//                 <div className="flex items-start justify-between">
//                   <div className="flex-1">
//                     <h4 className="font-medium text-sm">{criterion.name}</h4>
//                     {criterion.description && (
//                       <p className="text-sm text-muted-foreground mt-1">
//                         {criterion.description}
//                       </p>
//                     )}
//                   </div>
//                   <div className="text-right ml-4">
//                     <p className="text-sm font-medium text-primary">
//                       {criterion.marks} marks
//                     </p>
//                   </div>
//                 </div>
//               </Card>
//             ))}
//           </div>
//           <div className="flex items-center gap-2 p-3 bg-blue-50 rounded-lg">
//             <AlertCircle className="w-4 h-4 text-blue-600 flex-shrink-0" />
//             <p className="text-sm text-blue-900">
//               Your recitation will be evaluated based on the above criteria
//             </p>
//           </div>
//         </div>
//       )}

//       {/* Recording Info */}
//       <div className="p-4 border-2 border-dashed rounded-lg">
//         <div className="flex items-center gap-3 mb-3">
//           <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
//             <Mic className="w-6 h-6 text-primary" />
//           </div>
//           <div>
//             <h3 className="font-medium">Record Your Recitation</h3>
//             <p className="text-sm text-muted-foreground">
//               Upload an audio or video recording of your recitation
//             </p>
//           </div>
//         </div>

//         <div className="space-y-3">
//           <div className="flex items-center gap-2 text-sm text-muted-foreground">
//             <Mic className="w-4 h-4" />
//             <span>Audio: MP3, WAV, OGG, WebM</span>
//           </div>
//           <div className="flex items-center gap-2 text-sm text-muted-foreground">
//             <Video className="w-4 h-4" />
//             <span>Video: MP4, WebM, OGG</span>
//           </div>
//           <div className="flex items-center gap-2 text-sm text-muted-foreground">
//             <AlertCircle className="w-4 h-4" />
//             <span>Maximum file size: 50MB</span>
//           </div>
//         </div>
//       </div>

//       {/* Upload Recording */}
//       <div className="space-y-2">
//         <Label htmlFor="recording">Upload Recording *</Label>
//         <Input
//           id="recording"
//           type="file"
//           onChange={handleFileChange}
//           accept="audio/*,video/*"
//           className="cursor-pointer"
//         />
//         {recording && (
//           <div className="p-3 bg-green-50 border border-green-200 rounded-lg">
//             <p className="text-sm font-medium text-green-900">
//               {recording.name}
//             </p>
//             <p className="text-xs text-green-700 mt-1">
//               Size: {(recording.size / (1024 * 1024)).toFixed(2)} MB
//               {recording.type.startsWith('audio/') && ' • Audio'}
//               {recording.type.startsWith('video/') && ' • Video'}
//             </p>
//           </div>
//         )}
//       </div>

//       {/* Tips */}
//       <div className="p-4 bg-amber-50 border border-amber-200 rounded-lg">
//         <h4 className="font-medium text-amber-900 mb-2 flex items-center gap-2">
//           <AlertCircle className="w-4 h-4" />
//           Recording Tips
//         </h4>
//         <ul className="space-y-1 text-sm text-amber-800">
//           <li>• Record in a quiet environment</li>
//           <li>• Speak clearly and at a moderate pace</li>
//           <li>• Ensure proper pronunciation and tajweed rules</li>
//           <li>• Test your recording before submitting</li>
//           <li>• Make sure the audio quality is clear</li>
//         </ul>
//       </div>

//       {/* Submit */}
//       <div className="flex justify-end gap-2 pt-4 border-t">
//         <Button variant="outline" onClick={() => window.history.back()}>
//           Cancel
//         </Button>
//         <Button onClick={handleSubmit} disabled={loading || !recording}>
//           <Upload className="w-4 h-4 mr-2" />
//           {loading ? 'Uploading...' : 'Submit Recitation'}
//         </Button>
//       </div>
//     </div>
//   );
// }
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Assessment } from '@/types/assessment';
import { useStudentSubmission } from '@/hooks/useStudentSubmission';
import { toast } from 'sonner';
import { Upload, Mic, Video, FileIcon } from 'lucide-react';
import { motion } from 'framer-motion';

interface RecitationSubmissionFormProps {
  assessment: Assessment;
  onSubmitSuccess: () => void;
}

export function RecitationSubmissionForm({
  assessment,
  onSubmitSuccess,
}: RecitationSubmissionFormProps) {
  const { submitRecitation, loading } = useStudentSubmission();
  const [recording, setRecording] = useState<File | null>(null);

  const handleRecordingChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const selectedFile = e.target.files[0];
      const maxSize = 50 * 1024 * 1024; // 50MB

      if (selectedFile.size > maxSize) {
        toast.error('File size must be less than 50MB');
        return;
      }

      if (!selectedFile.type.startsWith('audio/') && !selectedFile.type.startsWith('video/')) {
        toast.error('Please upload an audio or video file');
        return;
      }

      setRecording(selectedFile);
    }
  };

  const handleSubmit = async () => {
    if (!recording) {
      toast.error('Please upload a recording');
      return;
    }

    try {
      await submitRecitation(assessment.id, recording); onSubmitSuccess();
    } catch (error: any) {
      toast.error(error.message || 'Failed to submit recitation');
    }
  };

  const criteria = assessment.evaluation_criteria?.criteria || [];

  return (
    <div className="space-y-6">
      {/* Instructions */}
      {assessment.instructions && (
        <Card className="p-5 bg-gray-50 border border-gray-200 shadow-xl rounded-2xl">
          <h3 className="font-semibold text-[#333333] mb-3">Instructions</h3>
          <p className="text-[#666666] whitespace-pre-wrap">{assessment.instructions}</p>
        </Card>
      )}

      {/* Evaluation Criteria */}
      {criteria.length > 0 && (
        <Card className="p-5 bg-[#204B62]/5 border border-[#204B62]/20 shadow-xl rounded-2xl">
          <h3 className="font-semibold text-[#204B62] mb-4">Evaluation Criteria</h3>
          <div className="space-y-4">
            {criteria.map((criterion: any, index: number) => (
              <motion.div
                key={criterion.id}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
                className="flex items-start gap-3 p-4 bg-white border border-gray-200 rounded-xl"
              >
                <Badge className="bg-[#204B62] text-white">
                  {index + 1}
                </Badge>
                <div className="flex-1">
                  <h4 className="font-semibold text-[#204B62] mb-1">{criterion.name}</h4>
                  {criterion.description && (
                    <p className="text-[#204B62]/80 text-sm mb-2">{criterion.description}</p>
                  )}
                  <Badge className="bg-gradient-to-r from-[#C2922E] to-[#A07622] text-white">
                    {criterion.marks} marks
                  </Badge>
                </div>
              </motion.div>
            ))}
          </div>
          <p className="text-[#204B62] text-sm mt-4 italic">
            Your recitation will be evaluated based on the above criteria
          </p>
        </Card>
      )}

      {/* Upload Recording */}
      <Card className="p-6 bg-gray-50 border border-gray-200 shadow-xl rounded-2xl">
        <Label className="text-[#333333] font-semibold text-lg mb-4 block">
          Upload Recording *
        </Label>
        <div className="space-y-4">
          <div className="flex items-center gap-2 text-[#666666] text-sm mb-3">
            <Mic className="w-4 h-4" />
            <span>Audio</span>
            <span className="mx-2">or</span>
            <Video className="w-4 h-4" />
            <span>Video</span>
          </div>
          <Input
            type="file"
            onChange={handleRecordingChange}
            accept="audio/*,video/*"
            className="bg-white border-gray-200 focus:border-[#00843D] transition-all shadow-lg rounded-xl file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:bg-gradient-to-r file:from-[#00843D] file:to-[#00662F] file:text-white file:cursor-pointer hover:file:opacity-90"
          />
          {recording && (
            <Card className="p-4 bg-[#00843D]/5 border border-[#00843D]/20 shadow-xl rounded-xl">
              <div className="flex items-center gap-3">
                {recording.type.startsWith('audio/') ? (
                  <Mic className="w-5 h-5 text-[#00843D]" />
                ) : (
                  <Video className="w-5 h-5 text-[#00843D]" />
                )}
                <div className="flex-1">
                  <p className="font-medium text-[#00843D]">{recording.name}</p>
                  <p className="text-sm text-[#00843D]/80">
                    Size: {(recording.size / (1024 * 1024)).toFixed(2)} MB
                    {recording.type.startsWith('audio/') && ' • Audio'}
                    {recording.type.startsWith('video/') && ' • Video'}
                  </p>
                </div>
              </div>
            </Card>
          )}
          <p className="text-sm text-[#666666]">
            Upload an audio or video recording of your recitation (Max 50MB)
          </p>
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
          disabled={loading || !recording}
          className="flex-1 bg-gradient-to-r from-[#00843D] to-[#00662F] hover:from-[#00662F] hover:to-[#00843D] text-white shadow-lg rounded-xl"
        >
          {loading ? 'Submitting...' : 'Submit Recitation'}
        </Button>
      </div>
    </div>
  );
}
