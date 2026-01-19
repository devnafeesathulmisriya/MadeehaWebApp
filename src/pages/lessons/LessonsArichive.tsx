import { useState } from 'react';
import {
  Search,
  Calendar as CalendarIcon,
  Headphones,
  Play,
  ChevronLeft,
  ChevronRight,
  X,
  Upload,
  Clock,
  BookOpen,
  TrendingUp,
  Trash2,
} from 'lucide-react';
import { Button } from '../../components/ui/button';
import { Input } from '../../components/ui/input';
import { Card } from '../../components/ui/card';
import { useParams, Link } from 'react-router-dom';
import { Badge } from '../../components/ui/badge';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '../../components/ui/dialog';
import { AudioPlayer } from '../../components/audio/AudioPlayer';
import { UploadAudioModal } from '../../components/audio/UploadAudioModal';
import { motion, Variants } from 'framer-motion';
import { useBatchLessons } from '../../hooks/useBatchLessons';
import type { LessonListItem } from '../../types/batchLessons.types';
import { useToast } from '../../hooks/use-toast';
import { useAuth } from '../../contexts/AuthContext';


export function LessonsArchive() {
  const { id } = useParams<{ id: string }>();
  const { lessons, batchInfo, stats, loading, uploading, error, refetch, uploadLesson, deleteLesson } = useBatchLessons(id);
  const { toast } = useToast();
  const { profile } = useAuth(); // Add this line

  // State
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedLesson, setSelectedLesson] = useState<LessonListItem | null>(null);
  const [fromDate, setFromDate] = useState<string>('');
  const [toDate, setToDate] = useState<string>('');
  const [isUploadModalOpen, setIsUploadModalOpen] = useState(false);

  // Filter lessons
  const filteredLessons = lessons.filter((lesson) => {
    const matchesSearch =
      lesson.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      lesson.description.toLowerCase().includes(searchQuery.toLowerCase());

    if (!matchesSearch) return false;

    if (fromDate || toDate) {
      const lessonTime = new Date(lesson.rawDate).getTime();
      const fromTime = fromDate ? new Date(fromDate).getTime() : null;
      const toTime = toDate ? new Date(toDate).getTime() : null;

      const matchesDate =
        (!fromTime || lessonTime >= fromTime) &&
        (!toTime || lessonTime <= toTime);

      return matchesDate;
    }

    return true;
  });

  // Animations
  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.08 },
    },
  };

  const itemVariants: Variants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.5,
        ease: "easeOut"
      },
    },
  };

  const statVariants: Variants = {
    hidden: { opacity: 0, scale: 0.8 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: {
        duration: 0.4,
        ease: "easeOut"
      },
    },
  };

  const handlePlayLesson = (lesson: LessonListItem) => {
    setSelectedLesson(lesson);
  };

  const handleClosePlayer = () => {
    setSelectedLesson(null);
  };

  const handlePrevious = () => {
    if (!selectedLesson) return;
    const currentIndex = filteredLessons.findIndex((l) => l.id === selectedLesson.id);
    if (currentIndex > 0) {
      setSelectedLesson(filteredLessons[currentIndex - 1]);
    }
  };

  const handleNext = () => {
    if (!selectedLesson) return;
    const currentIndex = filteredLessons.findIndex((l) => l.id === selectedLesson.id);
    if (currentIndex < filteredLessons.length - 1) {
      setSelectedLesson(filteredLessons[currentIndex + 1]);
    }
  };

  const handleUpload = async (data: any) => {
    const result = await uploadLesson(data);
    if (result?.error) {
      toast({
        title: 'Upload Failed',
        description: result.error,
        variant: 'destructive',
      });
    } else {
      toast({
        title: 'Lesson Uploaded',
        description: 'Audio lesson has been published successfully',
      });
      setIsUploadModalOpen(false);
    }
  };

  const handleDelete = async (lessonId: string) => {
    if (!confirm('Are you sure you want to delete this lesson?')) return;

    const result = await deleteLesson(lessonId);
    if (result.error) {
      toast({
        title: 'Delete Failed',
        description: result.error,
        variant: 'destructive',
      });
    } else {
      toast({
        title: 'Lesson Deleted',
        description: 'The lesson has been removed',
      });
    }
  };

  // Stats cards data
  const statsCards = [
    {
      label: 'Total Lessons',
      value: stats.totalLessons.toString(),
      icon: BookOpen,
      color: 'from-[#00843D] to-[#00662F]',
    },
    {
      label: 'Total Duration',
      value: stats.totalDuration,
      icon: Clock,
      color: 'from-[#7E0B0B] to-[#5e0808]',
    },
    {
      label: 'This Month',
      value: stats.thisMonthCount.toString(),
      icon: TrendingUp,
      color: 'from-[#C2922E] to-[#a07621]',
    },
    {
      label: 'Latest Upload',
      value: stats.latestUpload,
      icon: Upload,
      color: 'from-[#004F24] to-[#003819]',
    },
  ];

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-[var(--color-pure-white)]">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#00843D]" />
      </div>
    );
  }

  if (error) {
    return (
      <div className="p-6 min-h-screen bg-transparent">
        <Card className="p-6 bg-red-50 border border-red-200 max-w-2xl mx-auto mt-12">
          <h3 className="text-lg font-semibold text-red-800 mb-2">Error Loading Lessons</h3>
          <p className="text-red-600">{error}</p>
          <Button onClick={refetch} className="mt-4 bg-[#870A5A] hover:bg-[#A80B68]">
            Try Again
          </Button>
        </Card>
      </div>
    );
  }

  return (
    <div className="p-6 space-y-6 bg-[var(--color-pure-white)] min-h-screen">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <div className="flex items-center justify-between">
          <div>
            <div className="flex items-center gap-2 text-sm text-[#666666] mb-2">
              <Link to="/dashboard/batches" className="hover:text-[#00843D] transition-colors">
                Batches
              </Link>
              <ChevronRight className="w-4 h-4" />
              <span className="text-[#00843D]">{batchInfo.name}</span>
            </div>
            <h1 className="text-3xl font-bold text-[#333333] mb-2">Lessons Archive</h1>
            <p className="text-[#666666] font-medium">
              {batchInfo.course} • {stats.totalLessons} lessons
            </p>
          </div>

          {/* Only show upload button for admin and teacher roles */}
          {profile?.role !== 'student' && (
            <Button
              onClick={() => setIsUploadModalOpen(true)}
              className="bg-gradient-to-r from-[#00843D] to-[#00662F] hover:from-[#00662F] hover:to-[#00843D] text-white shadow-lg"
            >
              <Upload className="w-4 h-4 mr-2" />
              Upload Lesson
            </Button>
          )}
        </div>
      </motion.div>

      {/* Stats Cards */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="grid grid-cols-1 md:grid-cols-4 gap-4"
      >
        {statsCards.map((stat, index) => (
          <motion.div key={stat.label} variants={statVariants} whileHover={{ y: -5 }}>
            <Card className="p-6 bg-white/40 backdrop-blur-xl border border-white/20 shadow-xl hover:shadow-2xl transition-all rounded-2xl relative overflow-hidden group">
              {/* Hover gradient overlay */}
              <div className="absolute inset-0 bg-gradient-to-br from-transparent via-white/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

              <p className="text-sm text-[#666666] font-medium relative z-10">{stat.label}</p>
              <motion.p
                initial={{ scale: 0.5, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ delay: 0.2 + index * 0.1, type: "spring", stiffness: 200 }}
                className="text-3xl font-bold text-[#333333] mt-2 relative z-10"
              >
                {stat.value}
              </motion.p>

              {/* Bottom shine effect */}
              <motion.div
                className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-white/40 to-transparent"
                initial={{ x: "-100%" }}
                whileHover={{ x: "100%" }}
                transition={{ duration: 0.8, ease: "easeInOut" }}
              />
            </Card>
          </motion.div>
        ))}
      </motion.div>

      {/* Filters */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.2 }}
      >
        <Card className="p-4 bg-white/40 backdrop-blur-xl border border-white/20 shadow-xl rounded-2xl">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#666666]" />
              <Input
                type="search"
                placeholder="Search lessons by title or content..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10 bg-white/50 backdrop-blur-sm border-white/30 focus:border-[#C2922E] transition-colors rounded-xl"
              />
            </div>
            <div className="flex gap-2">
              <div className="relative">
                <CalendarIcon className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#666666] pointer-events-none" />
                <Input
                  type="date"
                  placeholder="From date"
                  value={fromDate}
                  onChange={(e) => setFromDate(e.target.value)}
                  className="pl-10 bg-white/50 backdrop-blur-sm border-white/30 focus:border-[#C2922E] transition-colors rounded-xl"
                />
              </div>
              <div className="relative">
                <CalendarIcon className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#666666] pointer-events-none" />
                <Input
                  type="date"
                  placeholder="To date"
                  value={toDate}
                  onChange={(e) => setToDate(e.target.value)}
                  className="pl-10 bg-white/50 backdrop-blur-sm border-white/30 focus:border-[#C2922E] transition-colors rounded-xl"
                />
              </div>
            </div>
          </div>

          {(searchQuery || fromDate || toDate) && (
            <div className="flex items-center gap-2 mt-4">
              <span className="text-sm text-[#666666]">Active filters:</span>
              {searchQuery && (
                <Badge className="bg-[#00843D]/20 backdrop-blur-sm text-[#00843D] border border-white/20">
                  Search: {searchQuery}
                  <X
                    className="w-3 h-3 ml-1 cursor-pointer"
                    onClick={() => setSearchQuery('')}
                  />
                </Badge>
              )}
              {fromDate && (
                <Badge className="bg-[#7E0B0B]/20 backdrop-blur-sm text-[#7E0B0B] border border-white/20">
                  From: {fromDate}
                  <X
                    className="w-3 h-3 ml-1 cursor-pointer"
                    onClick={() => setFromDate('')}
                  />
                </Badge>
              )}
              {toDate && (
                <Badge className="bg-[#7E0B0B]/20 backdrop-blur-sm text-[#7E0B0B] border border-white/20">
                  To: {toDate}
                  <X
                    className="w-3 h-3 ml-1 cursor-pointer"
                    onClick={() => setToDate('')}
                  />
                </Badge>
              )}
            </div>
          )}
        </Card>
      </motion.div>

      {/* Lessons List */}
      {filteredLessons.length === 0 ? (
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
        >
          <Card className="p-12 bg-white/40 backdrop-blur-xl border border-white/20 shadow-xl rounded-2xl text-center">
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: "spring", stiffness: 200, delay: 0.2 }}
              className="w-20 h-20 bg-gradient-to-br from-purple-100 to-purple-200 rounded-full flex items-center justify-center mx-auto mb-4 shadow-lg"
            >
              <Headphones className="w-10 h-10 text-purple-600" />
            </motion.div>
            <h3 className="text-xl font-bold text-[#333333] mb-2">
              {searchQuery || fromDate || toDate ? 'No lessons found' : 'No Lessons Found'}
            </h3>
            <p className="text-[#666666]">
              {searchQuery || fromDate || toDate
                ? 'Try adjusting your search or filters'
                : 'No lessons have been uploaded yet'}
            </p>
          </Card>
        </motion.div>
      ) : (
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4"
        >
          {filteredLessons.map((lesson) => (
            <motion.div
              key={lesson.id}
              variants={itemVariants}
              whileHover={{ y: -5, transition: { duration: 0.2 } }}
            >
              <Card
                className="p-6 bg-white/40 backdrop-blur-xl border border-white/20 shadow-xl hover:shadow-2xl transition-all rounded-2xl relative overflow-hidden group cursor-pointer"
              >
                {/* Hover gradient overlay */}
                <div className="absolute inset-0 bg-gradient-to-br from-transparent via-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                <div className="relative z-10">
                  <div className="flex items-start gap-4 mb-4">
                    <motion.div
                      whileHover={{ rotate: [0, -10, 10, 0], scale: 1.1 }}
                      transition={{ duration: 0.5 }}
                      className="w-14 h-14 bg-gradient-to-br from-[#00843D] to-[#00662F] rounded-xl flex items-center justify-center flex-shrink-0 shadow-lg"
                    >
                      <Headphones className="w-7 h-7 text-white" />
                    </motion.div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-2">
                        <h3 className="text-lg font-semibold text-[#333333] mb-2 line-clamp-2 flex-1 group-hover:text-[#00843D] transition-colors">
                          {lesson.title}
                        </h3>
                        <Button
                          size="icon"
                          variant="ghost"
                          onClick={(e: React.MouseEvent) => {
                            e.stopPropagation();
                            handleDelete(lesson.id);
                          }}
                          className="w-8 h-8 rounded-full hover:bg-red-50 flex-shrink-0"
                        >
                          <Trash2 className="w-4 h-4 text-red-600" />
                        </Button>
                      </div>
                      <Badge className="bg-[#C2922E]/20 backdrop-blur-sm text-[#C2922E] text-xs border border-white/20 shadow-sm">
                        {lesson.module}
                      </Badge>
                    </div>
                  </div>

                  <p className="text-sm text-[#666666] mb-4 line-clamp-2">{lesson.description}</p>

                  <div className="flex items-center justify-between text-sm text-[#666666] mb-4 bg-white/30 backdrop-blur-sm rounded-lg p-3 border border-white/20">
                    <span className="flex items-center gap-1">
                      <CalendarIcon className="w-4 h-4 text-[#C2922E]" />
                      {lesson.date}
                    </span>
                    <span className="flex items-center gap-1">
                      <Clock className="w-4 h-4 text-[#C2922E]" />
                      <span className="font-semibold text-[#333333]">{lesson.duration}</span>
                    </span>
                  </div>

                  <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                    <Button
                      onClick={() => handlePlayLesson(lesson)}
                      className="w-full bg-gradient-to-r from-[#00843D] to-[#00662F] hover:from-[#00662F] hover:to-[#00843D] text-white shadow-lg"
                    >
                      <Play className="w-4 h-4 mr-2 ml-0.5" />
                      Play Lesson
                    </Button>
                  </motion.div>
                </div>

                {/* Bottom shine effect */}
                <motion.div
                  className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-white/40 to-transparent"
                  initial={{ x: "-100%" }}
                  whileHover={{ x: "100%" }}
                  transition={{ duration: 0.8, ease: "easeInOut" }}
                />
              </Card>
            </motion.div>
          ))}
        </motion.div>
      )}

      {/* Audio Player Dialog */}
      <Dialog open={!!selectedLesson} onOpenChange={handleClosePlayer}>
        <DialogContent className="sm:max-w-[700px] bg-white/90 backdrop-blur-2xl border border-white/20 shadow-2xl rounded-2xl">
          {selectedLesson && (
            <>
              <DialogHeader>
                <div className="flex items-start gap-4">
                  <motion.div
                    initial={{ scale: 0, rotate: -180 }}
                    animate={{ scale: 1, rotate: 0 }}
                    transition={{ type: "spring", stiffness: 200 }}
                    className="w-16 h-16 bg-gradient-to-br from-[#00843D] to-[#00662F] rounded-xl flex items-center justify-center flex-shrink-0 shadow-lg"
                  >
                    <Headphones className="w-8 h-8 text-white" />
                  </motion.div>
                  <div className="flex-1">
                    <DialogTitle className="text-2xl font-bold text-[#333333] mb-2">
                      {selectedLesson.title}
                    </DialogTitle>
                    <div className="flex items-center gap-3 text-sm text-[#666666]">
                      <span className="flex items-center gap-1">
                        <CalendarIcon className="w-4 h-4" />
                        {selectedLesson.date}
                      </span>
                      <span>•</span>
                      <span className="flex items-center gap-1">
                        <Clock className="w-4 h-4" />
                        <span className="font-semibold">{selectedLesson.duration}</span>
                      </span>
                      <span>•</span>
                      <Badge className="bg-[#C2922E]/20 backdrop-blur-sm text-[#C2922E] text-xs border border-white/20">
                        {selectedLesson.module}
                      </Badge>
                    </div>
                  </div>
                  {/* <motion.div whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }}>
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={handleClosePlayer}
                      className="w-8 h-8 rounded-full hover:bg-red-50"
                    >
                      <X className="w-4 h-4 text-red-600" />
                    </Button>
                  </motion.div> */}
                </div>
              </DialogHeader>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.1 }}
                className="space-y-6 py-4"
              >
                {/* Animated Waveform - FIXED */}
                <div className="h-24 bg-gradient-to-r from-[#00843D]/10 via-[#00662F]/10 to-[#00843D]/10 rounded-xl flex items-center justify-center border border-white/30 backdrop-blur-sm relative overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent" />
                  <div className="flex items-end gap-1 h-16 relative z-10">
                    {[...Array(40)].map((_, i) => {
                      // Generate consistent random heights for each bar
                      const minHeight = 20;
                      const maxHeight = 100;
                      const baseHeight = minHeight + Math.random() * (maxHeight - minHeight);
                      const variation = 10 + Math.random() * 20;

                      return (
                        <motion.div
                          key={i}
                          className="w-1 bg-gradient-to-t from-[#00843D] to-[#00662F] rounded-full"
                          initial={{ height: `${minHeight}%` }}
                          animate={{
                            height: [
                              `${baseHeight}%`,
                              `${baseHeight + variation}%`,
                              `${baseHeight - variation}%`,
                              `${baseHeight}%`,
                            ],
                          }}
                          transition={{
                            duration: 1 + Math.random() * 1.5,
                            repeat: Infinity,
                            repeatType: "reverse",
                            ease: "easeInOut",
                            delay: i * 0.02,
                          }}
                          style={{
                            opacity: 0.4 + Math.random() * 0.6,
                          }}
                        />
                      );
                    })}
                  </div>
                </div>

                {/* Audio Player */}
                <div className="bg-white/40 backdrop-blur-xl border border-white/20 rounded-xl p-4 shadow-lg">
                  <AudioPlayer
                    title={selectedLesson.title}
                    duration={selectedLesson.duration}
                    src={selectedLesson.recordingUrl || undefined}
                  />
                </div>

                {/* Description */}
                <div className="p-4 bg-white/40 backdrop-blur-xl rounded-xl border border-white/20 shadow-lg">
                  <h4 className="text-sm font-semibold text-[#333333] mb-2">Lesson Description</h4>
                  <p className="text-sm text-[#666666]">{selectedLesson.description}</p>
                </div>

                {/* Navigation */}
                <div className="flex items-center justify-between pt-4 border-t border-white/30">
                  <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                    <Button
                      variant="outline"
                      onClick={handlePrevious}
                      disabled={
                        !selectedLesson ||
                        filteredLessons.findIndex((l) => l.id === selectedLesson.id) === 0
                      }
                      className="border-white/30 bg-white/40 backdrop-blur-md hover:bg-white/60 disabled:opacity-50 shadow-lg"
                    >
                      <ChevronLeft className="w-4 h-4 mr-2" />
                      Previous Lesson
                    </Button>
                  </motion.div>

                  <span className="text-sm text-[#666666]">
                    {selectedLesson &&
                      `${filteredLessons.findIndex((l) => l.id === selectedLesson.id) + 1} / ${filteredLessons.length
                      }`}
                  </span>

                  <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                    <Button
                      variant="outline"
                      onClick={handleNext}
                      disabled={
                        !selectedLesson ||
                        filteredLessons.findIndex((l) => l.id === selectedLesson.id) ===
                        filteredLessons.length - 1
                      }
                      className="border-white/30 bg-white/40 backdrop-blur-md hover:bg-white/60 disabled:opacity-50 shadow-lg"
                    >
                      Next Lesson
                      <ChevronRight className="w-4 h-4 ml-2" />
                    </Button>
                  </motion.div>
                </div>
              </motion.div>
            </>
          )}
        </DialogContent>
      </Dialog>

      {/* Upload Modal */}
      <UploadAudioModal
        open={isUploadModalOpen}
        onClose={() => setIsUploadModalOpen(false)}
        onUpload={handleUpload}
      />

      {/* Uploading Indicator */}
      {uploading && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50">
          <Card className="p-6 bg-white/90 backdrop-blur-xl border border-white/20 shadow-2xl rounded-2xl">
            <div className="flex items-center gap-3">
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-[#00843D]" />
              <span className="text-[#333333] font-medium">Uploading lesson...</span>
            </div>
          </Card>
        </div>
      )}
    </div>
  );
}
