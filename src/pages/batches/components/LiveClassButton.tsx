import { useState } from 'react';
import { Play, Video, Loader2 } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Button } from '../../../components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '../../../components/ui/dialog';
import { useClassSessionStatus } from '../../../hooks/useClassSessionStatus';
import { motion } from 'framer-motion';

interface LiveClassButtonProps {
  batchId: string;
  role: 'admin' | 'teacher' | 'student';
  isActive: boolean;
}

export function LiveClassButton({ batchId, role, isActive }: LiveClassButtonProps) {
  const { isLive, loading } = useClassSessionStatus(batchId);
  const [showDialog, setShowDialog] = useState(false);

  const handleClick = (e: React.MouseEvent) => {
    if (!isLive && role === 'student') {
      e.preventDefault();
      setShowDialog(true);
    }
  };

  if (!isActive) return null;

  // Teacher/Admin: "Take Class" button (always enabled)
  if (role === 'teacher' || role === 'admin') {
    return (
      <Link to={`/dashboard/batch/${batchId}/class`}>
        <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
          <Button className="bg-gradient-to-r from-[#00843D] to-[#00662F] hover:from-[#00662F] hover:to-[#00843D] text-white shadow-lg w-full">
            <Play className="w-4 h-4 mr-2" />
            Take Class
          </Button>
        </motion.div>
      </Link>
    );
  }

  // Student: "Join Class" button
  if (loading) {
    return (
      <Button disabled className="w-full bg-gray-200">
        <Loader2 className="w-4 h-4 mr-2 animate-spin" />
        Checking...
      </Button>
    );
  }

  return (
    <>
      <Link to={isLive ? `/dashboard/batch/${batchId}/class` : '#'} onClick={handleClick}>
        <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
          <Button
            className={`w-full shadow-lg ${isLive
                ? 'bg-gradient-to-r from-green-600 to-green-700 hover:from-green-700 hover:to-green-800 text-white animate-pulse'
                : 'bg-gradient-to-r from-gray-400 to-gray-500 hover:from-gray-500 hover:to-gray-600 text-white'
              }`}
          >
            {isLive ? (
              <>
                <Video className="w-4 h-4 mr-2" />
                Join Live Class
                <span className="ml-2 flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-2 w-2 rounded-full bg-white opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-white"></span>
                </span>
              </>
            ) : (
              <>
                <Video className="w-4 h-4 mr-2" />
                Join Class
              </>
            )}
          </Button>
        </motion.div>
      </Link>

      {/* No Class Dialog */}
      <Dialog open={showDialog} onOpenChange={setShowDialog}>
        <DialogContent className="bg-white/95 backdrop-blur-xl border border-white/20 shadow-2xl">
          <DialogHeader>
            <DialogTitle className="text-2xl text-[#00843D] flex items-center gap-2">
              <Video className="w-6 h-6" />
              No Live Class
            </DialogTitle>
            <DialogDescription className="text-base text-gray-700 mt-4">
              There is no live class session running at the moment. Please check back when your teacher starts the class, or check your schedule for the next class time.
            </DialogDescription>
          </DialogHeader>
          <div className="mt-6 flex justify-end">
            <Button
              onClick={() => setShowDialog(false)}
              className="bg-gradient-to-r from-[#00843D] to-[#00662F] text-white"
            >
              Okay, Got it
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}
