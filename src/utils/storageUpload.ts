import { supabase } from '../lib/supabaseClient'; // Use your existing client

export interface UploadResult {
  url: string | null;
  error: string | null;
}

/**
 * Uploads an audio file to Supabase Storage
 * @param file - Audio file to upload
 * @param batchId - Batch ID for organizing files
 * @returns Public URL or error
 */
export async function uploadLessonAudio(
  file: File,
  batchId: string
): Promise<UploadResult> {
  try {
    // Generate unique filename
    const timestamp = Date.now();
    const fileExt = file.name.split('.').pop();
    const fileName = `${batchId}/${timestamp}.${fileExt}`;

    // Upload to 'lesson-recordings' bucket
    const { data, error } = await supabase.storage
      .from('lesson-recordings')
      .upload(fileName, file, {
        cacheControl: '3600',
        upsert: false,
      });

    if (error) {
      console.error('Upload error:', error);
      return { url: null, error: error.message };
    }

    // Get public URL
    const { data: urlData } = supabase.storage
      .from('lesson-recordings')
      .getPublicUrl(data.path);

    return { url: urlData.publicUrl, error: null };
  } catch (err) {
    console.error('Upload exception:', err);
    return { url: null, error: 'Failed to upload file' };
  }
}

/**
 * Uploads a thumbnail image for a lesson
 */
export async function uploadLessonThumbnail(
  file: File,
  batchId: string
): Promise<UploadResult> {
  try {
    const timestamp = Date.now();
    const fileExt = file.name.split('.').pop();
    const fileName = `${batchId}/thumbnails/${timestamp}.${fileExt}`;

    const { data, error } = await supabase.storage
      .from('lesson-recordings')
      .upload(fileName, file, {
        cacheControl: '3600',
        upsert: false,
      });

    if (error) {
      return { url: null, error: error.message };
    }

    const { data: urlData } = supabase.storage
      .from('lesson-recordings')
      .getPublicUrl(data.path);

    return { url: urlData.publicUrl, error: null };
  } catch (err) {
    return { url: null, error: 'Failed to upload thumbnail' };
  }
}

/**
 * Deletes a lesson recording from storage
 */
export async function deleteLessonRecording(
  recordingUrl: string
): Promise<{ error: string | null }> {
  try {
    // Extract path from URL
    const url = new URL(recordingUrl);
    const pathParts = url.pathname.split('/');
    const filePath = pathParts.slice(-2).join('/'); // batch_id/filename

    const { error } = await supabase.storage
      .from('lesson-recordings')
      .remove([filePath]);

    if (error) {
      return { error: error.message };
    }

    return { error: null };
  } catch (err) {
    return { error: 'Failed to delete recording' };
  }
}
