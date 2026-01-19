// src/types/resource.ts

export interface Resource {
  id: string;
  title: string;
  description: string | null;
  file_name: string;
  file_url: string;
  file_size: number; // in bytes
  file_type: string; // pdf, mp4, mp3, pptx, etc.
  category: 'document' | 'video' | 'audio';
  course_id: string | null;
  uploaded_by: string;
  downloads: number;
  status: 'active' | 'archived';
  created_at: string;
  updated_at: string;
  
  // Joined data
  uploader_name?: string;
  course_title?: string;
}

export interface ResourceFormData {
  title: string;
  description: string;
  file: File | null;
  category: 'document' | 'video' | 'audio';
  course_id: string | null;
}

export interface ResourceStats {
  total_resources: number;
  total_documents: number;
  total_videos: number;
  total_audio: number;
  total_downloads: number;
}

export interface ResourceFilters {
  search: string;
  category: 'all' | 'document' | 'video' | 'audio';
  courseId: string | null;
  sortBy: 'created_at' | 'downloads' | 'title';
  sortOrder: 'asc' | 'desc';
}

// Helper function to format file size
export function formatFileSize(bytes: number): string {
  if (bytes === 0) return '0 Bytes';
  
  const k = 1024;
  const sizes = ['Bytes', 'KB', 'MB', 'GB'];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  
  return Math.round((bytes / Math.pow(k, i)) * 100) / 100 + ' ' + sizes[i];
}

// Helper function to get file category from MIME type
export function getCategoryFromMimeType(mimeType: string): 'document' | 'video' | 'audio' {
  if (mimeType.startsWith('video/')) return 'video';
  if (mimeType.startsWith('audio/')) return 'audio';
  return 'document';
}

// Helper function to get file extension
export function getFileExtension(filename: string): string {
  return filename.slice((filename.lastIndexOf(".") - 1 >>> 0) + 2).toLowerCase();
}