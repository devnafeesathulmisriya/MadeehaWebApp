import { format, isToday, isYesterday, isThisMonth } from 'date-fns';

/**
 * Converts PostgreSQL interval to seconds
 * Example: "01:30:00" -> 5400 seconds
 */
export function intervalToSeconds(interval: string | null): number {
  if (!interval) return 0;

  // Handle format: "HH:MM:SS" or "MM:SS"
  const parts = interval.split(':').map(Number);
  
  if (parts.length === 3) {
    const [hours, minutes, seconds] = parts;
    return hours * 3600 + minutes * 60 + seconds;
  } else if (parts.length === 2) {
    const [minutes, seconds] = parts;
    return minutes * 60 + seconds;
  }
  
  return 0;
}

/**
 * Formats seconds to "MM:SS" or "HH:MM:SS"
 */
export function formatDuration(seconds: number): string {
  const hours = Math.floor(seconds / 3600);
  const minutes = Math.floor((seconds % 3600) / 60);
  const secs = seconds % 60;

  if (hours > 0) {
    return `${hours}:${String(minutes).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
  }
  return `${minutes}:${String(secs).padStart(2, '0')}`;
}

/**
 * Formats total seconds to human readable "Xh Ym"
 */
export function formatTotalDuration(totalSeconds: number): string {
  const hours = Math.floor(totalSeconds / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);

  if (hours > 0) {
    return `${hours}h ${minutes}m`;
  }
  return `${minutes}m`;
}

/**
 * Formats date for display
 */
export function formatLessonDate(date: string): string {
  const d = new Date(date);
  
  if (isToday(d)) return 'Today';
  if (isYesterday(d)) return 'Yesterday';
  
  return format(d, 'dd MMM yyyy');
}

/**
 * Formats date for "latest upload" display
 */
export function formatLatestUpload(date: string | null): string {
  if (!date) return '-';
  
  const d = new Date(date);
  
  if (isToday(d)) return 'Today';
  if (isYesterday(d)) return 'Yesterday';
  
  return format(d, 'dd MMM');
}

/**
 * Checks if date is in current month
 */
export function isInCurrentMonth(date: string): boolean {
  return isThisMonth(new Date(date));
}

/**
 * Get audio duration from file
 */
export function getAudioDuration(file: File): Promise<number> {
  return new Promise((resolve, reject) => {
    const audio = new Audio();
    audio.preload = 'metadata';
    
    audio.onloadedmetadata = () => {
      URL.revokeObjectURL(audio.src);
      resolve(Math.floor(audio.duration));
    };
    
    audio.onerror = () => {
      reject(new Error('Failed to load audio'));
    };
    
    audio.src = URL.createObjectURL(file);
  });
}
