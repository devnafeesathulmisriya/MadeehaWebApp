
import { useState, useEffect } from "react";
import { Upload, X, FileAudio, Calendar, Clock, AlertCircle, Info } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Alert, AlertDescription } from "@/components/ui/alert";

interface UploadAudioModalProps {
  open: boolean;
  onClose: () => void;
  onUpload: (data: {
    title: string;
    description: string;
    lesson_date: string;
    file: File | null;
    uploadType: 'immediate' | 'scheduled';
    scheduled_publish_time: string | null; // Full ISO timestamp
    is_published: boolean;
    status: 'scheduled' | 'completed';
  }) => void;
}

export function UploadAudioModal({ open, onClose, onUpload }: UploadAudioModalProps) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [date, setDate] = useState(new Date().toISOString().split('T')[0]);
  const [file, setFile] = useState<File | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [uploadType, setUploadType] = useState<'immediate' | 'scheduled'>('immediate');
  const [scheduledTime, setScheduledTime] = useState("09:00");
  const [timeError, setTimeError] = useState("");

  // Validate scheduled time
  const validateScheduledTime = (selectedDate: string, selectedTime: string): boolean => {
    const now = new Date();
    const scheduledDateTime = new Date(`${selectedDate}T${selectedTime}`);
    
    // Add 1 minute buffer to prevent immediate past times
    const minScheduledTime = new Date(now.getTime() + 60000);
    
    if (scheduledDateTime <= minScheduledTime) {
      setTimeError("Scheduled time must be at least 1 minute in the future");
      return false;
    }
    
    setTimeError("");
    return true;
  };

  // Check validation whenever date or time changes
  useEffect(() => {
    if (uploadType === 'scheduled' && date && scheduledTime) {
      validateScheduledTime(date, scheduledTime);
    }
  }, [date, scheduledTime, uploadType]);

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    const droppedFile = e.dataTransfer.files[0];
    if (droppedFile && droppedFile.type.startsWith('audio/')) {
      setFile(droppedFile);
    }
  };

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = e.target.files?.[0];
    if (selectedFile) {
      setFile(selectedFile);
    }
  };

  const handleSubmit = () => {
    // Final validation before submit
    if (uploadType === 'scheduled') {
      if (!validateScheduledTime(date, scheduledTime)) {
        return;
      }
    }

    // Create scheduled publish timestamp
    let scheduledPublishTime: string | null = null;
    if (uploadType === 'scheduled') {
      scheduledPublishTime = new Date(`${date}T${scheduledTime}`).toISOString();
    }

    const data = {
      title,
      description,
      lesson_date: date,
      file,
      uploadType,
      scheduled_publish_time: scheduledPublishTime,
      is_published: uploadType === 'immediate', // Only publish immediately if not scheduled
      status: uploadType === 'immediate' ? 'completed' as const : 'scheduled' as const
    };

    onUpload(data);
    
    // Reset form
    setTitle("");
    setDescription("");
    setDate(new Date().toISOString().split('T')[0]);
    setFile(null);
    setUploadType('immediate');
    setScheduledTime("09:00");
    setTimeError("");
    onClose();
  };

  const handleDateChange = (newDate: string) => {
    setDate(newDate);
    if (uploadType === 'scheduled') {
      validateScheduledTime(newDate, scheduledTime);
    }
  };

  const handleTimeChange = (newTime: string) => {
    setScheduledTime(newTime);
    if (uploadType === 'scheduled') {
      validateScheduledTime(date, newTime);
    }
  };

  const handleUploadTypeChange = (value: 'immediate' | 'scheduled') => {
    setUploadType(value);
    setTimeError("");
    if (value === 'scheduled') {
      validateScheduledTime(date, scheduledTime);
    }
  };

  // Check if form is valid
  const isFormValid = () => {
    if (!title || !file) return false;
    if (uploadType === 'scheduled') {
      if (!scheduledTime || timeError) return false;
    }
    return true;
  };

  // Get minimum date (today)
  const minDate = new Date().toISOString().split('T')[0];

  // Format scheduled time display
  const getScheduledTimeDisplay = () => {
    if (!date || !scheduledTime) return '';
    const scheduledDate = new Date(`${date}T${scheduledTime}`);
    return scheduledDate.toLocaleString('en-US', {
      weekday: 'short',
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-[600px] max-w-[95vw] bg-white max-h-[90vh] overflow-y-auto">
        <DialogHeader className="px-1">
          <DialogTitle className="text-xl sm:text-2xl text-[#333333]">
            Upload Daily Audio Class
          </DialogTitle>
          <DialogDescription className="text-sm text-[#666666]">
            Share today's lesson recording with your students
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-4 sm:space-y-6 py-2 sm:py-4 px-1">
          {/* Title */}
          <div className="space-y-2">
            <Label htmlFor="title" className="text-sm sm:text-base text-[#333333]">
              Lesson Title *
            </Label>
            <Input
              id="title"
              placeholder="e.g., Makharij - Tongue Letters"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="bg-[#FFFAF0] border-[#E0D5CC] text-sm sm:text-base h-9 sm:h-10"
            />
          </div>

          {/* Description */}
          <div className="space-y-2">
            <Label htmlFor="description" className="text-sm sm:text-base text-[#333333]">
              Description
            </Label>
            <Textarea
              id="description"
              placeholder="Brief description of today's lesson..."
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              rows={3}
              className="bg-[#FFFAF0] border-[#E0D5CC] resize-none text-sm sm:text-base"
            />
          </div>

          {/* Upload Type Selection */}
          <div className="space-y-2">
            <Label htmlFor="upload-type" className="text-sm sm:text-base text-[#333333]">
              Publishing Type *
            </Label>
            <Select value={uploadType} onValueChange={handleUploadTypeChange}>
              <SelectTrigger className="bg-[#FFFAF0] border-[#E0D5CC] text-sm sm:text-base h-9 sm:h-10">
                <SelectValue placeholder="Select publishing type" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="immediate">
                  <div className="flex flex-col items-start">
                    <span className="font-medium">Publish Immediately</span>
                    <span className="text-xs text-[#666666]">Students can access right away</span>
                  </div>
                </SelectItem>
                <SelectItem value="scheduled">
                  <div className="flex flex-col items-start">
                    <span className="font-medium">Schedule for Later</span>
                    <span className="text-xs text-[#666666]">Auto-publish at specific time</span>
                  </div>
                </SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Date */}
          <div className="space-y-2">
            <Label htmlFor="date" className="text-sm sm:text-base text-[#333333]">
              {uploadType === 'scheduled' ? 'Scheduled Date *' : 'Class Date'}
            </Label>
            <div className="relative">
              <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#666666]" />
              <Input
                id="date"
                type="date"
                value={date}
                min={uploadType === 'scheduled' ? minDate : undefined}
                onChange={(e) => handleDateChange(e.target.value)}
                className="bg-[#FFFAF0] border-[#E0D5CC] pl-10 text-sm sm:text-base h-9 sm:h-10"
              />
            </div>
          </div>

          {/* Scheduled Time - Only show when scheduled is selected */}
          {uploadType === 'scheduled' && (
            <div className="space-y-3 bg-gradient-to-br from-[#FFFAF0] to-[#FFF5E6] p-3 sm:p-4 rounded-lg border-2 border-[#870A5A]/20">
              <Label htmlFor="scheduled-time" className="text-sm sm:text-base text-[#333333] flex items-center gap-2 font-semibold">
                <Clock className="w-4 h-4 text-[#870A5A]" />
                Scheduled Publishing Time *
              </Label>
              
              <div className="relative">
                <Clock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#666666]" />
                <Input
                  id="scheduled-time"
                  type="time"
                  value={scheduledTime}
                  onChange={(e) => handleTimeChange(e.target.value)}
                  className={`bg-white border-[#E0D5CC] pl-10 text-sm sm:text-base h-9 sm:h-10 ${
                    timeError ? 'border-red-500 focus:border-red-500' : ''
                  }`}
                />
              </div>
              
              {timeError ? (
                <Alert variant="destructive" className="mt-2">
                  <AlertCircle className="h-4 w-4" />
                  <AlertDescription className="text-xs sm:text-sm">
                    {timeError}
                  </AlertDescription>
                </Alert>
              ) : (
                <Alert className="mt-2 bg-white border-[#870A5A]/30">
                  <Info className="h-4 w-4 text-[#870A5A]" />
                  <AlertDescription className="text-xs sm:text-sm text-[#333333]">
                    <div className="font-medium mb-1">Lesson will be published at:</div>
                    <div className="text-[#870A5A] font-semibold">{getScheduledTimeDisplay()}</div>
                    <div className="mt-2 text-[#666666]">
                      The recording will be uploaded now but hidden from students until the scheduled time.
                    </div>
                  </AlertDescription>
                </Alert>
              )}
            </div>
          )}

          {/* Immediate Publishing Info */}
          {uploadType === 'immediate' && (
            <Alert className="bg-gradient-to-r from-green-50 to-emerald-50 border-green-200">
              <Info className="h-4 w-4 text-green-600" />
              <AlertDescription className="text-xs sm:text-sm text-green-800">
                This lesson will be immediately available to all students after upload.
              </AlertDescription>
            </Alert>
          )}

          {/* File Upload */}
          <div className="space-y-2">
            <Label className="text-sm sm:text-base text-[#333333]">Audio File *</Label>
            <div
              onDragOver={handleDragOver}
              onDragLeave={handleDragLeave}
              onDrop={handleDrop}
              className={`relative border-2 border-dashed rounded-xl p-4 sm:p-8 transition-all ${
                isDragging
                  ? "border-[#870A5A] bg-[#870A5A]/5"
                  : "border-[#E0D5CC] bg-[#FFFAF0]/50"
              }`}
            >
              {file ? (
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2 sm:gap-3 flex-1 min-w-0">
                    <div className="w-10 h-10 sm:w-12 sm:h-12 bg-gradient-to-br from-[#870A5A] to-[#441154] rounded-lg flex items-center justify-center flex-shrink-0">
                      <FileAudio className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="text-xs sm:text-sm text-[#333333] truncate font-medium">{file.name}</p>
                      <p className="text-xs text-[#666666]">
                        {(file.size / (1024 * 1024)).toFixed(2)} MB
                      </p>
                    </div>
                  </div>
                  <Button
                    size="icon"
                    variant="ghost"
                    onClick={() => setFile(null)}
                    className="w-7 h-7 sm:w-8 sm:h-8 rounded-full hover:bg-red-50 flex-shrink-0"
                  >
                    <X className="w-4 h-4 text-red-600" />
                  </Button>
                </div>
              ) : (
                <div className="text-center">
                  <div className="w-12 h-12 sm:w-16 sm:h-16 bg-gradient-to-br from-[#870A5A] to-[#441154] rounded-full flex items-center justify-center mx-auto mb-3 sm:mb-4">
                    <Upload className="w-6 h-6 sm:w-8 sm:h-8 text-white" />
                  </div>
                  <p className="text-sm sm:text-base text-[#333333] mb-1 px-2 font-medium">
                    Drag & drop your audio file here
                  </p>
                  <p className="text-xs sm:text-sm text-[#666666] mb-3 sm:mb-4">or</p>
                  <label htmlFor="file-upload">
                    <Button
                      type="button"
                      variant="outline"
                      size="sm"
                      className="border-[#870A5A] text-[#870A5A] hover:bg-[#870A5A] hover:text-white text-xs sm:text-sm h-8 sm:h-9"
                      onClick={() => document.getElementById('file-upload')?.click()}
                    >
                      Browse Files
                    </Button>
                  </label>
                  <input
                    id="file-upload"
                    type="file"
                    accept="audio/*"
                    onChange={handleFileSelect}
                    className="hidden"
                  />
                  <p className="text-xs text-[#666666] mt-2 sm:mt-3 px-2">
                    Supported: MP3, WAV, M4A, AAC (Max 100MB)
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Footer Actions */}
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-end gap-2 sm:gap-3 pt-3 sm:pt-4 border-t border-[#E0D5CC] px-1">
          <Button
            variant="outline"
            onClick={onClose}
            size="sm"
            className="border-[#E0D5CC] text-[#666666] text-xs sm:text-sm h-9 w-full sm:w-auto order-2 sm:order-1"
          >
            Cancel
          </Button>
          <Button
            onClick={handleSubmit}
            disabled={!isFormValid()}
            size="sm"
            className="bg-gradient-to-r from-[#870A5A] to-[#441154] hover:from-[#870A5A]/90 hover:to-[#441154]/90 text-white text-xs sm:text-sm h-9 disabled:opacity-50 disabled:cursor-not-allowed w-full sm:w-auto order-1 sm:order-2"
          >
            <Upload className="w-3 h-3 sm:w-4 sm:h-4 mr-1 sm:mr-2" />
            {uploadType === 'immediate' ? 'Publish Now' : 'Schedule Lesson'}
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}