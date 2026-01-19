import { useRef, useEffect, useState } from 'react';
import { Loader2, VideoOff } from 'lucide-react';
import { generateJitsiUrl } from '../../../lib/jitsi';

interface VideoMeetingProps {
  roomName: string;
  userName: string;
  role: 'admin' | 'teacher' | 'student';
  onEnd?: () => void;
}

export function VideoMeeting({ roomName, userName, role, onEnd }: VideoMeetingProps) {
  const iframeRef = useRef<HTMLIFrameElement>(null);
  const [loading, setLoading] = useState(true);
  const [permissionError, setPermissionError] = useState(false);

  useEffect(() => {
    // Construct the Jitsi URL
    const jitsiUrl = generateJitsiUrl(roomName, userName);

    if (iframeRef.current) {
      iframeRef.current.src = jitsiUrl;

      // Handle iframe load
      iframeRef.current.onload = () => {
        setLoading(false);
      };
    }
  }, [roomName, userName]);

  // Handle iframe permissions error might not be directly catchable, 
  // but we can show a general error if it fails to load or if the user denies permissions.
  // For now, we assume the browser handles the permission prompt for the iframe.

  return (
    <div className="w-full h-full relative bg-gray-900 rounded-lg overflow-hidden">
      {loading && (
        <div className="absolute inset-0 flex flex-col items-center justify-center bg-gray-900 z-10 text-white">
          <Loader2 className="w-12 h-12 animate-spin text-[#00843D] mb-4" />
          <p>Connecting to secure classroom...</p>
        </div>
      )}

      <iframe
        ref={iframeRef}
        title="Jitsi Meeting"
        className="w-full h-full border-0"
        allow="camera; microphone; display-capture; autoplay; clipboard-write"
        allowFullScreen
      />
    </div>
  );
}
