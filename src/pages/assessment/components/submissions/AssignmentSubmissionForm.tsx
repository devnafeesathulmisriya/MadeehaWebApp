import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Assessment } from '@/types/assessment';
import { useStudentSubmission } from '@/hooks/useStudentSubmission';
import { toast } from 'sonner';
import { Upload, FileIcon } from 'lucide-react';


interface AssignmentSubmissionFormProps {
  assessment: Assessment;
  onSubmitSuccess: () => void;
}

export function AssignmentSubmissionForm({
  assessment,
  onSubmitSuccess,
}: AssignmentSubmissionFormProps) {
  const { submitFileAssessment, loading } = useStudentSubmission();
  const [file, setFile] = useState<File | null>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const selectedFile = e.target.files[0];
      const allowedFormats = (assessment.allowed_formats || []).map(f => f.toLowerCase());

      const fileExt = selectedFile.name.split('.').pop()?.toLowerCase();

      if (allowedFormats.length > 0 && !allowedFormats.includes(fileExt || "")) {
        toast.error(`File must be one of: ${allowedFormats.join(', ')}`);
        return;
      }

      setFile(selectedFile);
    }
  };


  const handleSubmit = async () => {
    if (!file) {
      toast.error('Please upload your assignment file');
      return;
    }

    try {
      await submitFileAssessment(assessment.id, file);
      onSubmitSuccess();
    } catch (error: any) {
      toast.error(error.message || 'Failed to submit assignment');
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

      {/* Allowed Formats */}
      {assessment.allowed_formats && assessment.allowed_formats.length > 0 && (
        <Card className="p-5 bg-[#204B62]/5 border border-[#204B62]/20 shadow-xl rounded-2xl">
          <h3 className="font-semibold text-[#204B62] mb-2">Allowed File Formats</h3>
          <div className="flex flex-wrap gap-2">
            {assessment.allowed_formats.map((format) => (
              <Badge key={format} className="bg-[#204B62] text-white">
                {format}
              </Badge>
            ))}
          </div>
        </Card>
      )}

      {/* Upload File */}
      <Card className="p-6 bg-gray-50 border border-gray-200 shadow-xl rounded-2xl">
        <Label className="text-[#333333] font-semibold text-lg mb-4 block">
          Upload Your Assignment *
        </Label>
        <div className="space-y-4">
          <div className="relative">
            <Input
              type="file"
              onChange={handleFileChange}
              className="bg-white border-gray-200 focus:border-[#00843D] transition-all shadow-lg rounded-xl file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:bg-gradient-to-r file:from-[#00843D] file:to-[#00662F] file:text-white file:cursor-pointer hover:file:opacity-90"
            />
          </div>
          {file && (
            <Card className="p-4 bg-[#00843D]/5 border border-[#00843D]/20 shadow-xl rounded-xl">
              <div className="flex items-center gap-3">
                <FileIcon className="w-5 h-5 text-[#00843D]" />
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
          {loading ? 'Submitting...' : 'Submit Assignment'}
        </Button>
      </div>
    </div>
  );
}
