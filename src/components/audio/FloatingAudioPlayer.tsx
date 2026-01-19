import { useState } from "react";
import { Play, Pause, SkipBack, SkipForward, X, ChevronUp } from "lucide-react";
import { Button } from "../ui/button";
import { Slider } from "../ui/slider";

interface FloatingAudioPlayerProps {
  title: string;
  batchName: string;
  onViewFull: () => void;
  onClose: () => void;
}

export function FloatingAudioPlayer({ title, batchName, onViewFull, onClose }: FloatingAudioPlayerProps) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [totalDuration] = useState(180); // seconds
  const [isMinimized, setIsMinimized] = useState(false);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const togglePlay = () => {
    setIsPlaying(!isPlaying);
  };

  const skip = (seconds: number) => {
    setCurrentTime(Math.max(0, Math.min(currentTime + seconds, totalDuration)));
  };

  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 md:left-64 bg-white border-t border-[#E0D5CC] shadow-2xl">
      {/* Progress Bar - Always visible */}
      <div className="absolute top-0 left-0 right-0 h-1 bg-[#F5EFE7]">
        <div
          className="h-full bg-gradient-to-r from-[#870A5A] to-[#441154] transition-all duration-300"
          style={{ width: `${(currentTime / totalDuration) * 100}%` }}
        />
      </div>

      {!isMinimized && (
        <div className="p-4">
          <div className="flex items-center gap-4">
            {/* Song Info */}
            <div className="flex-1 min-w-0">
              <h4 className="text-sm text-[#333333] truncate">{title}</h4>
              <p className="text-xs text-[#666666] truncate">{batchName}</p>
            </div>

            {/* Controls - Desktop */}
            <div className="hidden md:flex items-center gap-3">
              <Button
                size="icon"
                variant="ghost"
                onClick={() => skip(-10)}
                className="w-9 h-9 rounded-full hover:bg-[#FFFAF0]"
              >
                <SkipBack className="w-4 h-4 text-[#441154]" />
              </Button>

              <Button
                size="icon"
                onClick={togglePlay}
                className="w-11 h-11 rounded-full bg-gradient-to-br from-[#870A5A] to-[#441154] hover:from-[#870A5A]/90 hover:to-[#441154]/90 text-white"
              >
                {isPlaying ? <Pause className="w-5 h-5" /> : <Play className="w-5 h-5 ml-0.5" />}
              </Button>

              <Button
                size="icon"
                variant="ghost"
                onClick={() => skip(10)}
                className="w-9 h-9 rounded-full hover:bg-[#FFFAF0]"
              >
                <SkipForward className="w-4 h-4 text-[#441154]" />
              </Button>
            </div>

            {/* Timeline - Desktop */}
            <div className="hidden md:flex items-center gap-3 w-64">
              <span className="text-xs text-[#666666] w-10 text-right">
                {formatTime(currentTime)}
              </span>
              <Slider
                value={[currentTime]}
                max={totalDuration}
                step={1}
                onValueChange={(value: number[]) => setCurrentTime(value[0])}
                className="flex-1"
              />
              <span className="text-xs text-[#666666] w-10">
                {formatTime(totalDuration)}
              </span>
            </div>

            {/* Controls - Mobile */}
            <div className="md:hidden">
              <Button
                size="icon"
                onClick={togglePlay}
                className="w-10 h-10 rounded-full bg-gradient-to-br from-[#870A5A] to-[#441154] text-white"
              >
                {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4 ml-0.5" />}
              </Button>
            </div>

            {/* Action Buttons */}
            <div className="flex items-center gap-2">
              <Button
                variant="ghost"
                size="sm"
                onClick={onViewFull}
                className="hidden md:flex text-[#870A5A] hover:text-[#870A5A]/90 hover:bg-[#870A5A]/5"
              >
                View Full
              </Button>
              <Button
                size="icon"
                variant="ghost"
                onClick={() => setIsMinimized(true)}
                className="w-8 h-8 rounded-full hover:bg-[#FFFAF0]"
              >
                <ChevronUp className="w-4 h-4 text-[#666666]" />
              </Button>
              <Button
                size="icon"
                variant="ghost"
                onClick={onClose}
                className="w-8 h-8 rounded-full hover:bg-red-50"
              >
                <X className="w-4 h-4 text-red-600" />
              </Button>
            </div>
          </div>

          {/* Mobile Timeline */}
          <div className="md:hidden mt-3 flex items-center gap-2">
            <span className="text-xs text-[#666666]">
              {formatTime(currentTime)}
            </span>
            <Slider
              value={[currentTime]}
              max={totalDuration}
              step={1}
              onValueChange={(value: number[]) => setCurrentTime(value[0])}
              className="flex-1"
            />
            <span className="text-xs text-[#666666]">
              {formatTime(totalDuration)}
            </span>
          </div>
        </div>
      )}

      {isMinimized && (
        <div className="p-3 flex items-center justify-between cursor-pointer" onClick={() => setIsMinimized(false)}>
          <div className="flex items-center gap-3 flex-1 min-w-0">
            <Button
              size="icon"
              onClick={(e: React.MouseEvent<HTMLButtonElement>) => {
                e.stopPropagation();
                togglePlay();
              }}
              className="w-9 h-9 rounded-full bg-gradient-to-br from-[#870A5A] to-[#441154] text-white"
            >
              {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4 ml-0.5" />}
            </Button>
            <div className="flex-1 min-w-0">
              <p className="text-sm text-[#333333] truncate">{title}</p>
            </div>
          </div>
          <Button
            size="icon"
            variant="ghost"
            onClick={(e: React.MouseEvent<HTMLButtonElement>) => {
              e.stopPropagation();
              onClose();
            }}
            className="w-8 h-8 rounded-full hover:bg-red-50"
          >
            <X className="w-4 h-4 text-red-600" />
          </Button>
        </div>
      )}
    </div>
  );
}
