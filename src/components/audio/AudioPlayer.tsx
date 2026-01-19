import { useState, useRef, useEffect } from "react";
import { Play, Pause, SkipBack, SkipForward, Volume2, Maximize2 } from "lucide-react";
import { Button } from "../ui/button";
import { Slider } from "../ui/slider";

interface AudioPlayerProps {
  title: string;
  duration: string;
  src?: string; // Added for actual audio playback
  onViewFull?: () => void;
  compact?: boolean;
}

export function AudioPlayer({ title, duration, src, onViewFull, compact = false }: AudioPlayerProps) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [totalDuration, setTotalDuration] = useState(180); // seconds
  const [volume, setVolume] = useState(70);
  const audioRef = useRef<HTMLAudioElement>(null);

  // Parse duration string to seconds
  useEffect(() => {
    if (duration) {
      const parts = duration.split(':');
      let seconds = 0;
      if (parts.length === 3) {
        seconds = parseInt(parts[0]) * 3600 + parseInt(parts[1]) * 60 + parseInt(parts[2]);
      } else if (parts.length === 2) {
        seconds = parseInt(parts[0]) * 60 + parseInt(parts[1]);
      }
      setTotalDuration(seconds);
    }
  }, [duration]);

  // Audio event handlers
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    const handleLoadedMetadata = () => {
      setTotalDuration(audio.duration);
    };

    const handleTimeUpdate = () => {
      setCurrentTime(audio.currentTime);
    };

    const handleEnded = () => {
      setIsPlaying(false);
      setCurrentTime(0);
    };

    audio.addEventListener('loadedmetadata', handleLoadedMetadata);
    audio.addEventListener('timeupdate', handleTimeUpdate);
    audio.addEventListener('ended', handleEnded);

    return () => {
      audio.removeEventListener('loadedmetadata', handleLoadedMetadata);
      audio.removeEventListener('timeupdate', handleTimeUpdate);
      audio.removeEventListener('ended', handleEnded);
    };
  }, []);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const togglePlay = () => {
    if (!audioRef.current) return;
    
    if (isPlaying) {
      audioRef.current.pause();
    } else {
      audioRef.current.play();
    }
    setIsPlaying(!isPlaying);
  };

  const skip = (seconds: number) => {
    if (!audioRef.current) return;
    audioRef.current.currentTime = Math.max(0, Math.min(audioRef.current.currentTime + seconds, totalDuration));
  };

  const handleSliderChange = (value: number[]) => {
    if (!audioRef.current) return;
    audioRef.current.currentTime = value[0];
    setCurrentTime(value[0]);
  };

  const handleVolumeChange = (value: number[]) => {
    if (!audioRef.current) return;
    const newVolume = value[0];
    audioRef.current.volume = newVolume / 100;
    setVolume(newVolume);
  };

  if (compact) {
    return (
      <>
        <audio ref={audioRef} src={src} preload="metadata" />
        <div className="flex items-center gap-3 p-3 bg-gradient-to-r from-[#870A5A]/5 to-[#441154]/5 rounded-xl border border-[#E0D5CC]">
          <Button
            size="icon"
            variant="ghost"
            onClick={togglePlay}
            className="w-10 h-10 rounded-full bg-[#870A5A] hover:bg-[#870A5A]/90 text-white"
          >
            {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4 ml-0.5" />}
          </Button>
          <div className="flex-1 min-w-0">
            <Slider
              value={[currentTime]}
              max={totalDuration}
              step={1}
              onValueChange={handleSliderChange}
              className="w-full"
            />
            <div className="flex items-center justify-between text-xs text-[#666666] mt-1">
              <span>{formatTime(currentTime)}</span>
              <span>{formatTime(totalDuration)}</span>
            </div>
          </div>
        </div>
      </>
    );
  }

  return (
    <>
      <audio ref={audioRef} src={src} preload="metadata" />
      <div className="space-y-4">
        {/* Progress Bar */}
        <div className="space-y-2">
          <Slider
            value={[currentTime]}
            max={totalDuration}
            step={1}
            onValueChange={handleSliderChange}
            className="w-full"
          />
          <div className="flex items-center justify-between text-sm text-[#666666]">
            <span>{formatTime(currentTime)}</span>
            <span>{formatTime(totalDuration)}</span>
          </div>
        </div>

        {/* Controls */}
        <div className="flex items-center justify-center gap-4">
          <Button
            size="icon"
            variant="ghost"
            onClick={() => skip(-10)}
            className="w-10 h-10 rounded-full hover:bg-[#FFFAF0]"
          >
            <SkipBack className="w-5 h-5 text-[#441154]" />
          </Button>

          <Button
            size="icon"
            onClick={togglePlay}
            disabled={!src}
            className="w-14 h-14 rounded-full bg-gradient-to-br from-[#870A5A] to-[#441154] hover:from-[#870A5A]/90 hover:to-[#441154]/90 text-white shadow-lg disabled:opacity-50"
          >
            {isPlaying ? <Pause className="w-6 h-6" /> : <Play className="w-6 h-6 ml-1" />}
          </Button>

          <Button
            size="icon"
            variant="ghost"
            onClick={() => skip(10)}
            className="w-10 h-10 rounded-full hover:bg-[#FFFAF0]"
          >
            <SkipForward className="w-5 h-5 text-[#441154]" />
          </Button>
        </div>

        {/* Additional Controls */}
        {onViewFull && (
          <div className="flex items-center justify-between pt-2 border-t border-[#E0D5CC]">
            <div className="flex items-center gap-2">
              <Volume2 className="w-4 h-4 text-[#666666]" />
              <Slider
                value={[volume]}
                max={100}
                step={1}
                onValueChange={handleVolumeChange}
                className="w-24"
              />
            </div>
            <Button
              variant="ghost"
              size="sm"
              onClick={onViewFull}
              className="text-[#870A5A] hover:text-[#870A5A]/90"
            >
              <Maximize2 className="w-4 h-4 mr-2" />
              View Full Lesson
            </Button>
          </div>
        )}
      </div>
    </>
  );
}
