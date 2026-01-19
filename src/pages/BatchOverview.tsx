import { useState } from "react";
import { Play, Users, BookOpen, Calendar, Bell, TrendingUp, Settings, Upload, Headphones, ChevronRight } from "lucide-react";
import { Button } from "../components/ui/button";
import { Card } from "../components/ui/card";
import { Badge } from "../components/ui/badge";
import { Link, useParams } from "react-router-dom";
import { Avatar, AvatarFallback } from "../components/ui/avatar";
import { AudioPlayer } from "../components/audio/AudioPlayer";
import { UploadAudioModal } from "../components/audio/UploadAudioModal";
import { motion, Variants } from "framer-motion";

export function BatchOverview() {
  const { id } = useParams();
  const [showUploadModal, setShowUploadModal] = useState(false);

  const batch = {
    id: 1,
    name: "Morning Quran Studies - Batch A",
    course: "Quran Recitation & Tajweed",
    description: "Comprehensive program focusing on proper Quranic recitation with Tajweed rules",
    teacher: {
      name: "Sheikh Ahmad Al-Mansour",
      initials: "AA",
      email: "ahmad.mansour@academy.com",
    },
    schedule: "Mon, Wed, Fri • 9:00 AM - 11:00 AM",
    students: 32,
    capacity: 35,
    progress: 68,
    attendance: 94,
    nextClass: "Today at 9:00 AM",
    status: "active",
  };

  const todayLesson = {
    title: "Makharij - Tongue Letters",
    date: "18 Nov 2025",
    duration: "45:30",
    description: "Detailed explanation of tongue letter articulation points including ن، ل، ر",
  };

  const pastClasses = [
    {
      id: 1,
      title: "Makharij - Throat Letters",
      date: "15 Nov 2025",
      duration: "42:15",
    },
    {
      id: 2,
      title: "Introduction to Makharij",
      date: "13 Nov 2025",
      duration: "38:45",
    },
    {
      id: 3,
      title: "Advanced Tajweed Rules - Review",
      date: "11 Nov 2025",
      duration: "51:20",
    },
    {
      id: 4,
      title: "Sifaat Al-Huroof",
      date: "8 Nov 2025",
      duration: "44:30",
    },
  ];

  const curriculum = [
    { id: 1, module: "Module 1: Arabic Alphabet", lessons: 12, completed: 12, status: "completed" },
    { id: 2, module: "Module 2: Basic Tajweed Rules", lessons: 15, completed: 15, status: "completed" },
    { id: 3, module: "Module 3: Makharij (Articulation Points)", lessons: 10, completed: 8, status: "current" },
    { id: 4, module: "Module 4: Sifaat (Characteristics)", lessons: 12, completed: 0, status: "upcoming" },
    { id: 5, module: "Module 5: Advanced Tajweed", lessons: 18, completed: 0, status: "upcoming" },
  ];

  const upcomingSessions = [
    { id: 1, topic: "Makharij: Lips Letters", date: "Nov 20", time: "9:00 AM", duration: "2 hours" },
    { id: 2, topic: "Makharij: Nasal Sounds", date: "Nov 22", time: "9:00 AM", duration: "2 hours" },
  ];

  const announcements = [
    { id: 1, title: "Quiz scheduled for next week", content: "Module 3 assessment will be held on Nov 22", time: "2 hours ago" },
    { id: 2, title: "New resources uploaded", content: "Practice sheets for Makharij now available", time: "1 day ago" },
  ];

  const topStudents = [
    { name: "Fatima Ahmed", initials: "FA", attendance: 100, performance: 95 },
    { name: "Sarah Ali", initials: "SA", attendance: 98, performance: 92 },
    { name: "Ali Hassan", initials: "AH", attendance: 96, performance: 90 },
    { name: "Maryam Yusuf", initials: "MY", attendance: 95, performance: 89 },
  ];

  const handleUpload = (data: any) => {
    console.log("Uploaded lesson:", data);
    setShowUploadModal(false);
  };

  // Animation variants
  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants: Variants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.5,
        ease: "easeOut" as const
      }
    }
  };

  return (
    <div className="p-6 space-y-6 bg-transparent min-h-screen">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="flex items-center justify-between"
      >
        <div>
          <h1 className="text-3xl font-bold text-[#333333] mb-2">{batch.name}</h1>
          <p className="text-[#666666] font-medium">{batch.course}</p>
        </div>
        <div className="flex items-center gap-3">
          <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
            <Button
              variant="outline"
              className="border-[#00843D]/30 bg-white/40 backdrop-blur-md text-[#00843D] hover:bg-[#00843D]/10 hover:border-[#00843D]/50 shadow-lg"
              onClick={() => setShowUploadModal(true)}
            >
              <Upload className="w-4 h-4 mr-2" />
              Upload Today's Class
            </Button>
          </motion.div>
          <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
            <Link to={`/dashboard/batch/${id}/settings`}>
              <Button variant="outline" className="border-white/30 bg-white/40 backdrop-blur-md hover:bg-white/60 text-[#333333] shadow-lg">
                <Settings className="w-4 h-4 mr-2" />
                Settings
              </Button>
            </Link>
          </motion.div>
          <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
            <Link to={`/dashboard/batch/${id}/class`}>
              <Button className="bg-gradient-to-r from-[#00843D] to-[#00662F] hover:from-[#00662F] hover:to-[#00843D] text-white px-8 shadow-lg">
                <Play className="w-5 h-5 mr-2" />
                Start Class Now
              </Button>
            </Link>
          </motion.div>
        </div>
      </motion.div>

      {/* Batch Summary */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5, delay: 0.1 }}
      >
        <Card className="p-6 bg-gradient-to-br from-[#00843D] to-[#00662F] text-white rounded-2xl shadow-xl relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-transparent via-white/5 to-transparent opacity-50" />
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 relative z-10">
            <div>
              <p className="text-white/80 text-sm mb-1">Teacher</p>
              <p className="text-lg font-semibold">{batch.teacher.name}</p>
            </div>
            <div>
              <p className="text-white/80 text-sm mb-1">Schedule</p>
              <p className="text-lg font-semibold">{batch.schedule}</p>
            </div>
            <div>
              <p className="text-white/80 text-sm mb-1">Students</p>
              <p className="text-lg font-semibold">{batch.students} / {batch.capacity}</p>
            </div>
            <div>
              <p className="text-white/80 text-sm mb-1">Next Class</p>
              <p className="text-lg font-semibold">{batch.nextClass}</p>
            </div>
          </div>
        </Card>
      </motion.div>

      {/* Today's Audio Lesson Card */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.2 }}
      >
        <Card className="p-6 bg-white/40 backdrop-blur-xl border border-white/20 shadow-xl rounded-2xl relative overflow-hidden group">
          <div className="absolute inset-0 bg-gradient-to-br from-transparent via-white/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

          <div className="relative z-10">
            <div className="flex items-start gap-4 mb-4">
              <motion.div
                whileHover={{ rotate: [0, -10, 10, 0], scale: 1.1 }}
                transition={{ duration: 0.5 }}
                className="w-16 h-16 bg-gradient-to-br from-[#00843D] to-[#00662F] rounded-xl flex items-center justify-center flex-shrink-0 shadow-lg"
              >
                <Headphones className="w-8 h-8 text-white" />
              </motion.div>
              <div className="flex-1">
                <div className="flex items-start justify-between mb-2">
                  <div>
                    <h2 className="text-2xl font-bold text-[#333333] mb-1">Today's Lesson: {todayLesson.title}</h2>
                    <p className="text-sm text-[#666666] flex items-center gap-2">
                      <Calendar className="w-4 h-4" />
                      {todayLesson.date}
                    </p>
                  </div>
                  <Badge className="bg-green-100 text-green-700 shadow-md">
                    Latest
                  </Badge>
                </div>
                <p className="text-[#666666]">{todayLesson.description}</p>
              </div>
            </div>

            <div className="bg-white/40 backdrop-blur-sm rounded-xl p-4 border border-white/20 shadow-lg">
              <AudioPlayer title={todayLesson.title} duration={todayLesson.duration} />
            </div>

            <div className="flex items-center justify-end mt-4 pt-4 border-t border-white/30">
              <Link to={`/dashboard/batch/${id}/lessons`}>
                <motion.div whileHover={{ x: 5 }}>
                  <Button variant="ghost" className="text-[#00843D] hover:text-[#00843D]/90 hover:bg-[#00843D]/5">
                    View All Classes
                    <ChevronRight className="w-4 h-4 ml-2" />
                  </Button>
                </motion.div>
              </Link>
            </div>
          </div>

          {/* Bottom shine effect */}
          <motion.div
            className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-white/40 to-transparent"
            initial={{ x: "-100%" }}
            whileHover={{ x: "100%" }}
            transition={{ duration: 0.8, ease: "easeInOut" as const }}
          />
        </Card>
      </motion.div>

      {/* Main Grid */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="grid grid-cols-1 lg:grid-cols-3 gap-6"
      >
        {/* Left Column - Curriculum & Sessions */}
        <div className="lg:col-span-2 space-y-6">
          {/* Past Classes List */}
          <motion.div variants={itemVariants}>
            <Card className="p-6 bg-white/40 backdrop-blur-xl border border-white/20 shadow-xl rounded-2xl relative overflow-hidden group">
              <div className="absolute inset-0 bg-gradient-to-br from-transparent via-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

              <div className="relative z-10">
                <div className="flex items-center justify-between mb-4">
                  <h2 className="text-xl font-semibold text-[#333333]">Previous Audio Classes</h2>
                  <Link to={`/dashboard/batch/${id}/lessons`}>
                    <Button variant="ghost" size="sm" className="text-[#00843D] hover:bg-[#00843D]/5">
                      View All
                    </Button>
                  </Link>
                </div>
                <div className="space-y-3">
                  {pastClasses.map((lesson, index) => (
                    <motion.div
                      key={lesson.id}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.1 }}
                      whileHover={{ scale: 1.02 }}
                      className="flex items-center gap-4 p-4 bg-white/40 backdrop-blur-sm rounded-xl border border-white/20 hover:shadow-lg transition-all group cursor-pointer"
                    >
                      <motion.div
                        whileHover={{ rotate: [0, -10, 10, 0] }}
                        className="w-12 h-12 bg-gradient-to-br from-[#00843D] to-[#00662F] rounded-lg flex items-center justify-center flex-shrink-0 shadow-lg"
                      >
                        <Headphones className="w-6 h-6 text-white" />
                      </motion.div>
                      <div className="flex-1 min-w-0">
                        <h3 className="text-[#333333] font-semibold mb-1">{lesson.title}</h3>
                        <div className="flex items-center gap-3 text-sm text-[#666666]">
                          <span className="flex items-center gap-1">
                            <Calendar className="w-3 h-3" />
                            {lesson.date}
                          </span>
                          <span>•</span>
                          <span className="font-semibold">{lesson.duration}</span>
                        </div>
                      </div>
                      <Button
                        size="icon"
                        variant="ghost"
                        className="w-10 h-10 rounded-full bg-gradient-to-r from-[#00843D] to-[#00662F] hover:from-[#00662F] hover:to-[#00843D] text-white opacity-0 group-hover:opacity-100 transition-opacity shadow-lg"
                      >
                        <Play className="w-4 h-4 ml-0.5" />
                      </Button>
                    </motion.div>
                  ))}
                </div>
              </div>
            </Card>
          </motion.div>

          {/* Course Progress */}
          <motion.div variants={itemVariants}>
            <Card className="p-6 bg-white/40 backdrop-blur-xl border border-white/20 shadow-xl rounded-2xl relative overflow-hidden group">
              <div className="absolute inset-0 bg-gradient-to-br from-transparent via-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

              <div className="relative z-10">
                <div className="flex items-center justify-between mb-4">
                  <h2 className="text-xl font-semibold text-[#333333]">Course Progress</h2>
                  <div className="flex items-center gap-2">
                    <TrendingUp className="w-5 h-5 text-[#00843D]" />
                    <span className="text-2xl text-[#00843D] font-bold">{batch.progress}%</span>
                  </div>
                </div>
                <div className="w-full h-3 bg-white/60 backdrop-blur-sm rounded-full overflow-hidden mb-6 shadow-inner">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${batch.progress}%` }}
                    transition={{ duration: 1.5, delay: 0.5, ease: "easeOut" as const }}
                    className="h-full bg-gradient-to-r from-[#00843D] to-[#00662F] rounded-full shadow-lg"
                  />
                </div>
                <div className="space-y-3">
                  {curriculum.map((module, index) => (
                    <motion.div
                      key={module.id}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.6 + index * 0.1 }}
                      className="flex items-center justify-between p-4 bg-white/40 backdrop-blur-sm rounded-lg border border-white/20"
                    >
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-2">
                          <h3 className="text-[#333333] font-semibold">{module.module}</h3>
                          <Badge className={`${module.status === "completed" ? "bg-green-100 text-green-700" :
                              module.status === "current" ? "bg-blue-100 text-blue-700" :
                                "bg-gray-100 text-gray-700"
                            } shadow-md`}>
                            {module.status}
                          </Badge>
                        </div>
                        <div className="flex items-center gap-4 text-sm text-[#666666]">
                          <span>{module.lessons} lessons</span>
                          <span>•</span>
                          <span>{module.completed} completed</span>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="text-lg text-[#00843D] font-bold">
                          {Math.round((module.completed / module.lessons) * 100)}%
                        </p>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            </Card>
          </motion.div>

          {/* Upcoming Sessions */}
          <motion.div variants={itemVariants}>
            <Card className="p-6 bg-white/40 backdrop-blur-xl border border-white/20 shadow-xl rounded-2xl relative overflow-hidden group">
              <div className="absolute inset-0 bg-gradient-to-br from-transparent via-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

              <div className="relative z-10">
                <h2 className="text-xl font-semibold text-[#333333] mb-4">Upcoming Sessions</h2>
                <div className="space-y-3">
                  {upcomingSessions.map((session, index) => (
                    <motion.div
                      key={session.id}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.1 }}
                      whileHover={{ scale: 1.02 }}
                      className="flex items-center gap-4 p-4 bg-white/40 backdrop-blur-sm rounded-lg border border-white/20"
                    >
                      <div className="w-12 h-12 bg-gradient-to-br from-[#00843D] to-[#00662F] rounded-lg flex items-center justify-center flex-shrink-0 shadow-lg">
                        <Calendar className="w-6 h-6 text-white" />
                      </div>
                      <div className="flex-1">
                        <h3 className="text-[#333333] font-semibold mb-1">{session.topic}</h3>
                        <p className="text-sm text-[#666666]">{session.date} • {session.time} • {session.duration}</p>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            </Card>
          </motion.div>
        </div>

        {/* Right Column - Stats & Announcements */}
        <div className="space-y-6">
          {/* Performance Stats */}
          <motion.div variants={itemVariants}>
            <Card className="p-6 bg-white/40 backdrop-blur-xl border border-white/20 shadow-xl rounded-2xl relative overflow-hidden group">
              <div className="absolute inset-0 bg-gradient-to-br from-transparent via-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

              <div className="relative z-10">
                <h2 className="text-xl font-semibold text-[#333333] mb-4">Performance Stats</h2>
                <div className="space-y-4">
                  <motion.div
                    whileHover={{ scale: 1.02 }}
                    className="flex items-center justify-between p-3 bg-white/40 backdrop-blur-sm rounded-lg border border-white/20"
                  >
                    <span className="text-[#666666] font-medium">Attendance Rate</span>
                    <span className="text-2xl text-green-600 font-bold">{batch.attendance}%</span>
                  </motion.div>
                  <motion.div
                    whileHover={{ scale: 1.02 }}
                    className="flex items-center justify-between p-3 bg-white/40 backdrop-blur-sm rounded-lg border border-white/20"
                  >
                    <span className="text-[#666666] font-medium">Course Completion</span>
                    <span className="text-2xl text-[#00843D] font-bold">{batch.progress}%</span>
                  </motion.div>
                  <motion.div
                    whileHover={{ scale: 1.02 }}
                    className="flex items-center justify-between p-3 bg-white/40 backdrop-blur-sm rounded-lg border border-white/20"
                  >
                    <span className="text-[#666666] font-medium">Active Students</span>
                    <span className="text-2xl text-[#204B62] font-bold">{batch.students}</span>
                  </motion.div>
                </div>
              </div>
            </Card>
          </motion.div>

          {/* Announcements */}
          <motion.div variants={itemVariants}>
            <Card className="p-6 bg-white/40 backdrop-blur-xl border border-white/20 shadow-xl rounded-2xl relative overflow-hidden group">
              <div className="absolute inset-0 bg-gradient-to-br from-transparent via-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

              <div className="relative z-10">
                <div className="flex items-center gap-2 mb-4">
                  <Bell className="w-5 h-5 text-[#00843D]" />
                  <h2 className="text-xl font-semibold text-[#333333]">Announcements</h2>
                </div>
                <div className="space-y-3">
                  {announcements.map((announcement, index) => (
                    <motion.div
                      key={announcement.id}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.1 }}
                      whileHover={{ scale: 1.02 }}
                      className="p-4 bg-white/40 backdrop-blur-sm rounded-lg border border-white/20"
                    >
                      <h3 className="text-[#333333] font-semibold mb-1">{announcement.title}</h3>
                      <p className="text-sm text-[#666666] mb-2">{announcement.content}</p>
                      <p className="text-xs text-[#666666]">{announcement.time}</p>
                    </motion.div>
                  ))}
                </div>
              </div>
            </Card>
          </motion.div>

          {/* Top Students */}
          <motion.div variants={itemVariants}>
            <Card className="p-6 bg-white/40 backdrop-blur-xl border border-white/20 shadow-xl rounded-2xl relative overflow-hidden group">
              <div className="absolute inset-0 bg-gradient-to-br from-transparent via-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

              <div className="relative z-10">
                <h2 className="text-xl font-semibold text-[#333333] mb-4">Top Performers</h2>
                <div className="space-y-3">
                  {topStudents.map((student, idx) => (
                    <motion.div
                      key={idx}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: idx * 0.1 }}
                      whileHover={{ scale: 1.02 }}
                      className="flex items-center gap-3 p-3 bg-white/40 backdrop-blur-sm rounded-lg border border-white/20"
                    >
                      <Avatar className="w-10 h-10 bg-gradient-to-br from-[#00843D] to-[#00662F] shadow-lg">
                        <AvatarFallback className="text-white font-semibold">{student.initials}</AvatarFallback>
                      </Avatar>
                      <div className="flex-1">
                        <p className="text-[#333333] text-sm font-semibold">{student.name}</p>
                        <p className="text-xs text-[#666666]">
                          {student.attendance}% attendance • {student.performance}% performance
                        </p>
                      </div>
                    </motion.div>
                  ))}
                </div>
                <Link to={`/dashboard/batch/${id}/students`}>
                  <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                    <Button variant="outline" className="w-full mt-4 border-[#00843D] text-[#00843D] hover:bg-[#00843D]/5 font-semibold shadow-lg">
                      View All Students
                    </Button>
                  </motion.div>
                </Link>
              </div>
            </Card>
          </motion.div>
        </div>
      </motion.div>

      {/* Upload Modal */}
      <UploadAudioModal
        open={showUploadModal}
        onClose={() => setShowUploadModal(false)}
        onUpload={handleUpload}
      />
    </div>
  );
}
