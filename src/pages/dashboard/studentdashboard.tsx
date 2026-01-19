import { BookOpen, Calendar, Clock, Trophy, TrendingUp, CheckCircle2, AlertCircle, User, FileText, Video } from "lucide-react";
import { StatCard } from "../../components/dashboard/StatCard";
import { Card } from "../../components/ui/card";
import { Button } from "../../components/ui/button";
import { IslamicPattern } from "../../components/patterns/IslamicPattern";
import { Badge } from "../../components/ui/badge";
import { Progress } from "../../components/ui/progress";
import { motion, Variants } from "framer-motion";

export function StudentDashboard() {
  const enrolledCourses = [
    {
      id: 1,
      name: "Quran Recitation",
      teacher: "Sheikh Ahmad",
      progress: 75,
      nextClass: "Today, 09:00 AM",
      status: "in-progress",
      color: "from-[#00843D] to-[#00662F]"
    },
    {
      id: 2,
      name: "Arabic Grammar",
      teacher: "Ustadh Yusuf",
      progress: 45,
      nextClass: "Today, 11:00 AM",
      status: "in-progress",
      color: "from-[#C2922E] to-[#a07621]"
    },
    {
      id: 3,
      name: "Islamic History",
      teacher: "Dr. Aisha",
      progress: 90,
      nextClass: "Tomorrow, 02:00 PM",
      status: "in-progress",
      color: "from-[#7E0B0B] to-[#5e0808]"
    },
  ];

  const upcomingAssignments = [
    {
      id: 1,
      title: "Tajweed Practice - Surah Al-Mulk",
      course: "Quran Recitation",
      dueDate: "Today",
      dueTime: "11:59 PM",
      priority: "high",
      type: "submission"
    },
    {
      id: 2,
      title: "Grammar Exercises - Chapter 5",
      course: "Arabic Grammar",
      dueDate: "Tomorrow",
      dueTime: "05:00 PM",
      priority: "medium",
      type: "homework"
    },
    {
      id: 3,
      title: "Essay - The Golden Age of Islam",
      course: "Islamic History",
      dueDate: "In 3 days",
      dueTime: "11:59 PM",
      priority: "low",
      type: "essay"
    },
  ];

  const recentAchievements = [
    { id: 1, title: "Perfect Attendance", description: "Attended all classes this week", icon: Trophy, color: "bg-[#C2922E]" },
    { id: 2, title: "Quick Learner", description: "Completed 3 courses", icon: TrendingUp, color: "bg-[#00843D]" },
    { id: 3, title: "Assignment Master", description: "Submitted 10 assignments on time", icon: CheckCircle2, color: "bg-[#204B62]" },
  ];

  const todaySchedule = [
    { id: 1, course: "Quran Recitation", time: "09:00 AM - 10:00 AM", type: "live", teacher: "Sheikh Ahmad" },
    { id: 2, course: "Arabic Grammar", time: "11:00 AM - 12:00 PM", type: "live", teacher: "Ustadh Yusuf" },
    { id: 3, course: "Study Time", time: "03:00 PM - 04:00 PM", type: "self-study", teacher: null },
  ];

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
    <div className="p-3 sm:p-4 md:p-6 space-y-4 sm:space-y-5 md:space-y-6 relative min-h-screen bg-[var(--color-pure-white)]">
      {/* Background Pattern */}
      <IslamicPattern className="fixed top-0 right-0 w-64 h-64 sm:w-80 sm:h-80 md:w-96 md:h-96 text-[#00843D]/5 pointer-events-none opacity-0 sm:opacity-100" />

      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 sm:gap-4"
      >
        <div className="w-full sm:w-auto">
          <h1 className="text-xl sm:text-2xl md:text-3xl font-bold text-[#333333] mb-1 sm:mb-2">
            My Learning Dashboard
          </h1>
          <p className="text-sm sm:text-base text-[#666666]">
            Continue your journey to excellence!
          </p>
        </div>

        {/* Profile Quick View */}

      </motion.div>

      {/* Stats Grid */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 md:gap-6"
      >
        <motion.div variants={itemVariants}>
          <StatCard
            title="Enrolled Courses"
            value="8"
            icon={BookOpen}
            color="purple"
          />
        </motion.div>
        <motion.div variants={itemVariants}>
          <StatCard
            title="Completed"
            value="12"
            icon={CheckCircle2}
            color="teal"
          />
        </motion.div>
        <motion.div variants={itemVariants}>
          <StatCard
            title="Assignments Due"
            value="3"
            icon={FileText}
            color="maroon"
          />
        </motion.div>
        <motion.div variants={itemVariants}>
          <StatCard
            title="Achievements"
            value="24"
            icon={Trophy}
            color="purple"
          />
        </motion.div>
      </motion.div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 sm:gap-5 md:gap-6">

        {/* Left Column - Courses and Assignments */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="lg:col-span-2 space-y-4 sm:space-y-5 md:space-y-6"
        >

          {/* My Courses */}
          <Card className="p-4 sm:p-5 md:p-6 bg-white/40 backdrop-blur-xl border border-white/20 shadow-xl rounded-xl sm:rounded-2xl">
            <div className="flex items-center justify-between mb-4 sm:mb-5 md:mb-6">
              <h2 className="text-lg sm:text-xl font-semibold text-[#333333]">
                My Courses
              </h2>
              <Button
                variant="ghost"
                className="text-[#C2922E] hover:text-[#C2922E]/80 hover:bg-white/50 text-xs sm:text-sm px-2 sm:px-3 py-1.5 sm:py-2"
              >
                View All
              </Button>
            </div>

            <motion.div
              variants={containerVariants}
              initial="hidden"
              animate="visible"
              className="space-y-3 sm:space-y-4"
            >
              {enrolledCourses.map((course) => (
                <motion.div
                  key={course.id}
                  variants={itemVariants}
                  whileHover={{ scale: 1.02, y: -2 }}
                  className="p-3 sm:p-4 bg-white/60 backdrop-blur-md rounded-lg sm:rounded-xl border border-white/30 shadow-lg hover:shadow-xl transition-all cursor-pointer active:scale-[0.98]"
                >
                  <div className="flex items-start justify-between mb-3 gap-2">
                    <div className="flex-1 min-w-0">
                      <h3 className="font-semibold text-[#333333] text-sm sm:text-base mb-1 truncate">
                        {course.name}
                      </h3>
                      <p className="text-xs sm:text-sm text-[#666666] flex items-center gap-1.5">
                        <User className="w-3 h-3 sm:w-4 sm:h-4" />
                        {course.teacher}
                      </p>
                    </div>
                    <Badge className={`bg-gradient-to-r ${course.color} text-white shadow-md text-xs whitespace-nowrap`}>
                      {course.progress}%
                    </Badge>
                  </div>

                  <div className="space-y-2">
                    <Progress value={course.progress} className="h-2" />
                    <div className="flex items-center justify-between text-xs sm:text-sm">
                      <span className="text-[#666666] flex items-center gap-1">
                        <Clock className="w-3 h-3 sm:w-4 sm:h-4" />
                        {course.nextClass}
                      </span>
                      <Button
                        size="sm"
                        className="bg-[#00843D] hover:bg-[#00843D]/90 text-white h-7 sm:h-8 px-2 sm:px-3 text-xs"
                      >
                        Continue
                      </Button>
                    </div>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </Card>

          {/* Upcoming Assignments */}
          <Card className="p-4 sm:p-5 md:p-6 bg-white/40 backdrop-blur-xl border border-white/20 shadow-xl rounded-xl sm:rounded-2xl">
            <div className="flex items-center gap-2 mb-4 sm:mb-5">
              <AlertCircle className="w-5 h-5 text-[#7E0B0B]" />
              <h2 className="text-lg sm:text-xl font-semibold text-[#333333]">
                Upcoming Assignments
              </h2>
            </div>

            <motion.div
              variants={containerVariants}
              initial="hidden"
              animate="visible"
              className="space-y-3"
            >
              {upcomingAssignments.map((assignment) => (
                <motion.div
                  key={assignment.id}
                  variants={itemVariants}
                  whileHover={{ scale: 1.02, x: 5 }}
                  className="p-3 sm:p-4 bg-white/60 backdrop-blur-md rounded-lg sm:rounded-xl border border-white/30 shadow-lg hover:shadow-xl transition-all cursor-pointer active:scale-[0.98]"
                >
                  <div className="flex items-start gap-3">
                    <div className={`w-8 h-8 sm:w-10 sm:h-10 rounded-full flex items-center justify-center flex-shrink-0 ${assignment.priority === "high" ? "bg-[#7E0B0B]/10 text-[#7E0B0B]" :
                        assignment.priority === "medium" ? "bg-[#C2922E]/10 text-[#C2922E]" :
                          "bg-[#00843D]/10 text-[#00843D]"
                      }`}>
                      <FileText className="w-4 h-4 sm:w-5 sm:h-5" />
                    </div>

                    <div className="flex-1 min-w-0">
                      <p className="font-medium text-[#333333] text-sm sm:text-base mb-1">
                        {assignment.title}
                      </p>
                      <p className="text-xs sm:text-sm text-[#666666] mb-2">
                        {assignment.course}
                      </p>
                      <div className="flex items-center gap-2 flex-wrap">
                        <Badge
                          variant="outline"
                          className={`text-[10px] sm:text-xs ${assignment.priority === "high" ? "border-[#7E0B0B]/30 text-[#7E0B0B] bg-[#7E0B0B]/10" :
                              assignment.priority === "medium" ? "border-[#C2922E]/30 text-[#C2922E] bg-[#C2922E]/10" :
                                "border-[#00843D]/30 text-[#00843D] bg-[#00843D]/10"
                            }`}
                        >
                          Due: {assignment.dueDate}
                        </Badge>
                        <span className="text-[10px] sm:text-xs text-[#666666]">
                          {assignment.dueTime}
                        </span>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </Card>
        </motion.div>

        {/* Right Column - Schedule and Achievements */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="space-y-4 sm:space-y-5 md:space-y-6"
        >

          {/* Today's Schedule */}
          <Card className="p-4 sm:p-5 md:p-6 bg-white/40 backdrop-blur-xl border border-white/20 shadow-xl rounded-xl sm:rounded-2xl">
            <div className="flex items-center gap-2 mb-3 sm:mb-4">
              <Calendar className="w-4 h-4 sm:w-5 sm:h-5 text-[#00843D]" />
              <h2 className="text-lg sm:text-xl font-semibold text-[#333333]">
                Today's Schedule
              </h2>
            </div>

            <motion.div
              variants={containerVariants}
              initial="hidden"
              animate="visible"
              className="space-y-2.5 sm:space-y-3"
            >
              {todaySchedule.map((item) => (
                <motion.div
                  key={item.id}
                  variants={itemVariants}
                  whileHover={{ scale: 1.03, x: 5 }}
                  className="p-3 sm:p-4 bg-white/60 backdrop-blur-md rounded-lg sm:rounded-xl border border-white/30 shadow-lg hover:shadow-xl transition-all cursor-pointer active:scale-[0.98]"
                >
                  <div className="flex items-start gap-2.5 mb-2">
                    <div className={`w-8 h-8 sm:w-10 sm:h-10 rounded-full flex items-center justify-center flex-shrink-0 ${item.type === "live" ? "bg-[#00843D]/10 text-[#00843D]" : "bg-[#C2922E]/10 text-[#C2922E]"
                      }`}>
                      {item.type === "live" ? <Video className="w-4 h-4 sm:w-5 sm:h-5" /> : <BookOpen className="w-4 h-4 sm:w-5 sm:h-5" />}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="font-medium text-[#333333] text-sm sm:text-base truncate">
                        {item.course}
                      </p>
                      <p className="text-xs sm:text-sm text-[#666666] mb-1">
                        {item.time}
                      </p>
                      {item.teacher && (
                        <p className="text-[10px] sm:text-xs text-[#666666]">
                          {item.teacher}
                        </p>
                      )}
                    </div>
                    {item.type === "live" && (
                      <Badge className="bg-gradient-to-r from-[#00843D] to-[#00662F] text-white text-[10px] sm:text-xs">
                        Live
                      </Badge>
                    )}
                  </div>
                  {item.type === "live" && (
                    <Button
                      size="sm"
                      className="w-full bg-[#00843D] hover:bg-[#00843D]/90 text-white h-7 sm:h-8 text-xs"
                    >
                      Join Class
                    </Button>
                  )}
                </motion.div>
              ))}
            </motion.div>
          </Card>

          {/* Recent Achievements */}
          <Card className="p-4 sm:p-5 md:p-6 bg-white/40 backdrop-blur-xl border border-white/20 shadow-xl rounded-xl sm:rounded-2xl">
            <div className="flex items-center gap-2 mb-3 sm:mb-4">
              <Trophy className="w-4 h-4 sm:w-5 sm:h-5 text-[#C2922E]" />
              <h2 className="text-lg sm:text-xl font-semibold text-[#333333]">
                Recent Achievements
              </h2>
            </div>

            <motion.div
              variants={containerVariants}
              initial="hidden"
              animate="visible"
              className="space-y-2.5 sm:space-y-3"
            >
              {recentAchievements.map((achievement) => (
                <motion.div
                  key={achievement.id}
                  variants={itemVariants}
                  whileHover={{ scale: 1.03 }}
                  className="flex items-center gap-3 p-3 bg-white/60 backdrop-blur-md rounded-lg sm:rounded-xl border border-white/30 shadow-lg hover:shadow-xl transition-all cursor-pointer active:scale-[0.98]"
                >
                  <motion.div
                    whileHover={{ rotate: 360 }}
                    transition={{ duration: 0.6 }}
                    className={`w-10 h-10 sm:w-12 sm:h-12 rounded-full flex items-center justify-center ${achievement.color} text-white flex-shrink-0`}
                  >
                    <achievement.icon className="w-5 h-5 sm:w-6 sm:h-6" />
                  </motion.div>
                  <div className="flex-1 min-w-0">
                    <p className="font-semibold text-[#333333] text-sm sm:text-base truncate">
                      {achievement.title}
                    </p>
                    <p className="text-xs sm:text-sm text-[#666666]">
                      {achievement.description}
                    </p>
                  </div>
                </motion.div>
              ))}
            </motion.div>

            <Button
              variant="outline"
              className="w-full mt-3 sm:mt-4 border-[#00843D] text-[#00843D] hover:bg-[#00843D]/10 text-xs sm:text-sm"
            >
              View All Achievements
            </Button>
          </Card>
        </motion.div>
      </div>
    </div>
  );
}
