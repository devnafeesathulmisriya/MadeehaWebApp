// src/components/ResourceFormDialog.tsx

import { useState, useEffect } from 'react';
import { X, Upload, FileText, Video, Headphones } from 'lucide-react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from '../../../components/ui/dialog';
import { Button } from '../../../components/ui/button';
import { Input } from '../../../components/ui/input';
import { Label } from '../../../components/ui/label';
import { Textarea } from '../../../components/ui/textarea';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '../../../components/ui/select';
import { Badge } from '../../../components/ui/badge';
import { ResourceFormData } from '../../../types/resource';
import { formatFileSize } from '../../../types/resource';

interface ResourceFormDialogProps {
  open: boolean;
  onClose: () => void;
  onSubmit: (data: ResourceFormData) => Promise<void>;
  initialData?: Partial<ResourceFormData>;
  courses?: Array<{ id: string; title: string }>;
}

export function ResourceFormDialog({
  open,
  onClose,
  onSubmit,
  initialData,
  courses = [],
}: ResourceFormDialogProps) {
  const [formData, setFormData] = useState<ResourceFormData>({
    title: '',
    description: '',
    file: null,
    category: 'document',
    course_id: null,
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [dragActive, setDragActive] = useState(false);

  useEffect(() => {
    if (initialData) {
      setFormData((prev) => ({
        ...prev,
        ...initialData,
      }));
    }
  }, [initialData]);

  const handleFileChange = (file: File | null) => {
    if (!file) return;

    // Auto-detect category
    let category: 'document' | 'video' | 'audio' = 'document';
    if (file.type.startsWith('video/')) category = 'video';
    else if (file.type.startsWith('audio/')) category = 'audio';

    setFormData((prev) => ({
      ...prev,
      file,
      category,
      title: prev.title || file.name.replace(/\.[^/.]+$/, ''), // Set title from filename if empty
    }));
    setError(null);
  };

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setDragActive(true);
    } else if (e.type === 'dragleave') {
      setDragActive(false);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);

    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFileChange(e.dataTransfer.files[0]);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    // Validation
    if (!formData.title.trim()) {
      setError('Title is required');
      return;
    }

    if (!formData.file && !initialData) {
      setError('File is required');
      return;
    }

    try {
      setLoading(true);
      await onSubmit(formData);
      handleClose();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to save resource');
    } finally {
      setLoading(false);
    }
  };

  const handleClose = () => {
    setFormData({
      title: '',
      description: '',
      file: null,
      category: 'document',
      course_id: null,
    });
    setError(null);
    onClose();
  };

  const getCategoryIcon = () => {
    switch (formData.category) {
      case 'video':
        return <Video className="w-5 h-5" />;
      case 'audio':
        return <Headphones className="w-5 h-5" />;
      default:
        return <FileText className="w-5 h-5" />;
    }
  };

  return (
    <Dialog open={open} onOpenChange={handleClose}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto bg-gradient-to-br from-green-50 via-amber-50 to-emerald-50">
        <DialogHeader>
          <DialogTitle className="text-2xl font-bold text-[#333333]">
            {initialData ? 'Edit Resource' : 'Upload New Resource'}
          </DialogTitle>
          <DialogDescription className="text-[#666666]">
            {initialData
              ? 'Update the resource details below.'
              : 'Upload a new resource file for your courses.'}
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-6 mt-4">
          {/* File Upload Area */}
          {!initialData && (
            <div className="space-y-2">
              <Label className="text-[#333333]">
                File <span className="text-red-500">*</span>
              </Label>
              <div
                onDragEnter={handleDrag}
                onDragLeave={handleDrag}
                onDragOver={handleDrag}
                onDrop={handleDrop}
                className={`border-2 border-dashed rounded-xl p-8 text-center transition-all duration-300 ${dragActive
                  ? 'border-[#870A5A] bg-gradient-to-br from-purple-50 to-pink-50 scale-[1.02]'
                  : 'border-white/40 bg-white/40 backdrop-blur-sm hover:border-[#870A5A] hover:bg-white/60'
                  }`}
              >
                {formData.file ? (
                  <div className="space-y-4">
                    <div className="flex items-center justify-center">
                      <div className="w-16 h-16 bg-gradient-to-br from-[#870A5A] to-[#a30d6f] rounded-xl flex items-center justify-center text-white shadow-lg">
                        {getCategoryIcon()}
                      </div>
                    </div>
                    <div>
                      <p className="font-medium text-[#333333]">{formData.file.name}</p>
                      <Badge className="mt-2 bg-[#870A5A]/10 text-[#870A5A] border-[#870A5A]/20">
                        {formatFileSize(formData.file.size)}
                      </Badge>
                    </div>
                    <Button
                      type="button"
                      variant="outline"
                      onClick={() => setFormData((prev) => ({ ...prev, file: null }))}
                      className="border-red-500/40 text-red-500 hover:bg-red-50"
                    >
                      <X className="w-4 h-4 mr-2" />
                      Remove File
                    </Button>
                  </div>
                ) : (
                  <>
                    <Upload className="w-12 h-12 mx-auto text-[#870A5A] mb-4" />
                    <p className="text-lg font-medium text-[#333333] mb-2">
                      Drop your file here, or{' '}
                      <label className="text-[#870A5A] hover:text-[#a30d6f] cursor-pointer underline">
                        browse
                        <input
                          type="file"
                          className="hidden"
                          onChange={(e) => handleFileChange(e.target.files?.[0] || null)}
                          accept=".pdf,.doc,.docx,.ppt,.pptx,.mp4,.mp3,.wav"
                        />
                      </label>
                    </p>
                    <p className="text-sm text-[#666666]">
                      Supports: PDF, DOC, DOCX, PPT, PPTX, MP4, MP3, WAV
                    </p>
                  </>
                )}
              </div>
            </div>
          )}

          {/* Resource Details */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-[#333333]">Resource Details</h3>

            {/* Title */}
            <div className="space-y-2">
              <Label htmlFor="title" className="text-[#333333]">
                Title <span className="text-red-500">*</span>
              </Label>
              <Input
                id="title"
                type="text"
                value={formData.title}
                onChange={(e) => setFormData((prev) => ({ ...prev, title: e.target.value }))}
                placeholder="Enter resource title"
                className="bg-white/60 border-white/30"
                required
              />
            </div>

            {/* Description */}
            <div className="space-y-2">
              <Label htmlFor="description" className="text-[#333333]">
                Description
              </Label>
              <Textarea
                id="description"
                value={formData.description}
                onChange={(e) =>
                  setFormData((prev) => ({ ...prev, description: e.target.value }))
                }
                placeholder="Enter resource description (optional)"
                className="bg-white/60 border-white/30"
                rows={4}
              />
            </div>

            {/* Category and Course in Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* Category */}
              <div className="space-y-2">
                <Label htmlFor="category" className="text-[#333333]">
                  Category <span className="text-red-500">*</span>
                </Label>
                <Select
                  value={formData.category}
                  onValueChange={(value: any) =>
                    setFormData((prev) => ({ ...prev, category: value }))
                  }
                >
                  <SelectTrigger className="bg-white/60 border-white/30">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent className="bg-white/95 backdrop-blur-xl border border-white/30 shadow-2xl">
                    <SelectItem value="document">
                      <div className="flex items-center gap-2">
                        <FileText className="w-4 h-4" />
                        Document
                      </div>
                    </SelectItem>
                    <SelectItem value="video">
                      <div className="flex items-center gap-2">
                        <Video className="w-4 h-4" />
                        Video
                      </div>
                    </SelectItem>
                    <SelectItem value="audio">
                      <div className="flex items-center gap-2">
                        <Headphones className="w-4 h-4" />
                        Audio
                      </div>
                    </SelectItem>
                  </SelectContent>
                </Select>
              </div>

              {/* Course */}
              <div className="space-y-2">
                <Label htmlFor="course" className="text-[#333333]">
                  Associated Course (Optional)
                </Label>
                <Select
                  value={formData.course_id || 'none'}
                  onValueChange={(value: string) =>
                    setFormData((prev) => ({
                      ...prev,
                      course_id: value === 'none' ? null : value,
                    }))
                  }
                >
                  <SelectTrigger className="bg-white/60 border-white/30">
                    <SelectValue placeholder="Select course" />
                  </SelectTrigger>
                  <SelectContent className="bg-white/95 backdrop-blur-xl border border-white/30 shadow-2xl">
                    <SelectItem value="none">None</SelectItem>
                    {courses.map((course) => (
                      <SelectItem key={course.id} value={course.id}>
                        {course.title}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>
          </div>

          {/* Error Message */}
          {error && (
            <div className="p-4 bg-red-50/80 border border-red-200 rounded-xl backdrop-blur-sm">
              <p className="text-sm text-red-600 flex items-center gap-2">
                <X className="w-4 h-4" />
                {error}
              </p>
            </div>
          )}

          {/* Actions */}
          <div className="flex justify-end gap-3 pt-4 border-t border-white/30">
            <Button
              type="button"
              variant="outline"
              onClick={handleClose}
              disabled={loading}
              className="border-white/30 bg-white/40 hover:bg-white/60"
            >
              Cancel
            </Button>
            <Button
              type="submit"
              className="bg-gradient-to-r from-[#870A5A] to-[#a30d6f] hover:from-[#a30d6f] hover:to-[#870A5A] text-white shadow-lg"
              disabled={loading}
            >
              {loading ? 'Saving...' : initialData ? 'Update Resource' : 'Upload Resource'}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
