import { Users, BookOpen, ClipboardCheck, TrendingUp, Calendar, Clock, Award, AlertCircle, Video, FileText, MessageSquare, BarChart3 } from "lucide-react";
import { StatCard } from "../../components/dashboard/StatCard";
import { Card } from "../../components/ui/card";
import { Button } from "../../components/ui/button";
import { IslamicPattern } from "../../components/patterns/IslamicPattern";
import { Badge } from "../../components/ui/badge";
import { Progress } from "../../components/ui/progress";
import { motion, Variants } from "framer-motion";

export function TeacherDashboard() {
  const myCourses = [
    {
      id: 1,
      name: "Quran Recitation - Advanced",
      students: 24,
      batches: 2,
      completion: 65,
      nextClass: "Today, 09:00 AM",
      status: "active",
      pendingAssignments: 8
    },
    {
      id: 2,
      name: "Arabic Grammar Level 2",
      students: 18,
      batches: 1,
      completion: 45,
      nextClass: "Today, 11:00 AM",
      status: "active",
      pendingAssignments: 5
    },
    {
      id: 3,
      name: "Tajweed Fundamentals",
      students: 32,
      batches: 2,
      completion: 80,
      nextClass: "Tomorrow, 02:00 PM",
      status: "active",
      pendingAssignments: 12
    },
  ];

  const todaySchedule = [
    {
      id: 1,
      course: "Quran Recitation - Advanced",
      batch: "Batch A",
      time: "09:00 AM - 10:00 AM",
      students: 12,
      type: "live",
      room: "Virtual Room 1"
    },
    {
      id: 2,
      course: "Arabic Grammar Level 2",
      batch: "Morning Batch",
      time: "11:00 AM - 12:00 PM",
      students: 18,
      type: "live",
      room: "Virtual Room 2"
    },
    {
      id: 3,
      course: "Quran Recitation - Advanced",
      batch: "Batch B",
      time: "03:00 PM - 04:00 PM",
      students: 12,
      type: "scheduled",
      room: "Virtual Room 1"
    },
  ];

  const pendingTasks = [
    {
      id: 1,
      type: "grade",
      title: "Grade Tajweed Assignments",
      count: 12,
      course: "Tajweed Fundamentals",
      priority: "high",
      dueDate: "Today"
    },
    {
      id: 2,
      type: "review",
      title: "Review Quran Recitations",
      count: 8,
      course: "Quran Recitation",
      priority: "high",
      dueDate: "Today"
    },
    {
      id: 3,
      type: "feedback",
      title: "Provide Feedback on Essays",
      count: 5,
      course: "Arabic Grammar",
      priority: "medium",
      dueDate: "Tomorrow"
    },
    {
      id: 4,
      type: "message",
      title: "Respond to Parent Messages",
      count: 3,
      course: "Multiple Courses",
      priority: "low",
      dueDate: "This Week"
    },
  ];

  const recentActivity = [
    {
      id: 1,
      student: "Sarah Ali",
      action: "Submitted Assignment",
      course: "Quran Recitation",
      time: "10 min ago",
      type: "submission"
    },
    {
      id: 2,
      student: "Ahmed Khan",
      action: "Completed Lesson",
      course: "Arabic Grammar",
      time: "25 min ago",
      type: "completion"
    },
    {
      id: 3,
      student: "Fatima Hassan",
      action: "Asked Question",
      course: "Tajweed Fundamentals",
      time: "1 hour ago",
      type: "question"
    },
    {
      id: 4,
      student: "Ibrahim Yusuf",
      action: "Scored 95% on Quiz",
      course: "Quran Recitation",
      time: "2 hours ago",
      type: "achievement"
    },
  ];

  const studentPerformance = [
    { status: "Excellent", count: 28, percentage: 40, color: "bg-[#00843D]" },
    { status: "Good", count: 25, percentage: 35, color: "bg-[#204B62]" },
    { status: "Needs Attention", count: 12, percentage: 17, color: "bg-[#C2922E]" },
    { status: "At Risk", count: 5, percentage: 8, color: "bg-[#7E0B0B]" },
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
            Dashboard
          </h1>
          <p className="text-sm sm:text-base text-[#666666]">
            Welcome back, Sheikh Ahmad! Ready to inspire today?
          </p>
        </div>

        {/* Quick Actions */}
        <div className="flex flex-row w-full sm:w-auto gap-2 sm:gap-3">
          <motion.div
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="flex-1 sm:flex-none"
          >
            <Button className="w-full sm:w-auto bg-[#00843D] hover:bg-[#00843D]/90 text-white shadow-lg text-sm sm:text-base py-2 sm:py-2.5 px-3 sm:px-4">
              <Video className="w-3.5 h-3.5 sm:w-4 sm:h-4 mr-1.5 sm:mr-2" />
              <span className="hidden xs:inline">Start Class</span>
              <span className="xs:hidden">Class</span>
            </Button>
          </motion.div>
          <motion.div
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="flex-1 sm:flex-none"
          >
            <Button className="w-full sm:w-auto bg-[#204B62] hover:bg-[#204B62]/90 text-white shadow-lg text-sm sm:text-base py-2 sm:py-2.5 px-3 sm:px-4">
              <ClipboardCheck className="w-3.5 h-3.5 sm:w-4 sm:h-4 mr-1.5 sm:mr-2" />
              <span className="hidden xs:inline">Create Assignment</span>
              <span className="xs:hidden">Assignment</span>
            </Button>
          </motion.div>
        </div>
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
            title="Total Students"
            value="74"
            icon={Users}
            color="purple"
          />
        </motion.div>
        <motion.div variants={itemVariants}>
          <StatCard
            title="Active Courses"
            value="6"
            icon={BookOpen}
            color="maroon"
          />
        </motion.div>
        <motion.div variants={itemVariants}>
          <StatCard
            title="Pending Reviews"
            value="25"
            icon={ClipboardCheck}
            color="teal"
          />
        </motion.div>
        <motion.div variants={itemVariants}>
          <StatCard
            title="Avg. Performance"
            value="87%"
            icon={TrendingUp}
            color="purple"
          />
        </motion.div>
      </motion.div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 sm:gap-5 md:gap-6">

        {/* Left Column - Courses and Tasks */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="lg:col-span-2 space-y-4 sm:space-y-5 md:space-y-6"
        >

          {/* My Courses */}
          <Card className="p-4 sm:p-5 md:p-6 bg-white/40 backdrop-blur-xl border border-white/20 shadow-xl rounded-xl sm:rounded-2xl">
            <div className="flex items-center justify-between mb-4 sm:mb-5 md:mb-6">
              <h2 className="text-lg sm:text-xl font-semibold text-[#333333] flex items-center gap-2">
                <BookOpen className="w-5 h-5 text-[#7E0B0B]" />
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
              {myCourses.map((course) => (
                <motion.div
                  key={course.id}
                  variants={itemVariants}
                  whileHover={{ scale: 1.02, y: -2 }}
                  className="p-3 sm:p-4 bg-white/60 backdrop-blur-md rounded-lg sm:rounded-xl border border-white/30 shadow-lg hover:shadow-xl transition-all cursor-pointer active:scale-[0.98]"
                >
                  <div className="flex items-start justify-between mb-3 gap-2">
                    <div className="flex-1 min-w-0">
                      <h3 className="font-semibold text-[#333333] text-sm sm:text-base mb-2">
                        {course.name}
                      </h3>
                      <div className="flex flex-wrap items-center gap-2 sm:gap-3 text-xs sm:text-sm text-[#666666]">
                        <span className="flex items-center gap-1">
                          <Users className="w-3 h-3 sm:w-4 sm:h-4" />
                          {course.students} students
                        </span>
                        <span className="flex items-center gap-1">
                          <Users className="w-3 h-3 sm:w-4 sm:h-4" />
                          {course.batches} batches
                        </span>
                      </div>
                    </div>
                    <Badge className="bg-gradient-to-r from-[#7E0B0B] to-[#5e0808] text-white shadow-md text-xs whitespace-nowrap">
                      {course.completion}%
                    </Badge>
                  </div>

                  <div className="space-y-2">
                    <div className="flex items-center justify-between text-xs">
                      <span className="text-[#666666]">Course Progress</span>
                      <span className="font-medium text-[#333333]">{course.completion}%</span>
                    </div>
                    <Progress value={course.completion} className="h-2" />
                  </div>

                  <div className="flex items-center justify-between mt-3 pt-3 border-t border-white/30">
                    <div className="flex flex-col gap-1">
                      <span className="text-xs text-[#666666] flex items-center gap-1">
                        <Clock className="w-3 h-3" />
                        {course.nextClass}
                      </span>
                      {course.pendingAssignments > 0 && (
                        <span className="text-xs text-orange-600 flex items-center gap-1">
                          <AlertCircle className="w-3 h-3" />
                          {course.pendingAssignments} pending reviews
                        </span>
                      )}
                    </div>
                    <div className="flex gap-2">
                      <Button
                        size="sm"
                        variant="outline"
                        className="h-7 sm:h-8 px-2 sm:px-3 text-xs border-[#C2922E] text-[#C2922E] hover:bg-[#C2922E]/10"
                      >
                        Manage
                      </Button>
                      <Button
                        size="sm"
                        className="bg-[#00843D] hover:bg-[#00843D]/90 text-white h-7 sm:h-8 px-2 sm:px-3 text-xs"
                      >
                        Start Class
                      </Button>
                    </div>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </Card>

          {/* Pending Tasks */}
          <Card className="p-4 sm:p-5 md:p-6 bg-white/40 backdrop-blur-xl border border-white/20 shadow-xl rounded-xl sm:rounded-2xl">
            <div className="flex items-center gap-2 mb-4 sm:mb-5">
              <AlertCircle className="w-5 h-5 text-orange-500" />
              <h2 className="text-lg sm:text-xl font-semibold text-[#333333]">
                Pending Tasks
              </h2>
              <Badge variant="destructive" className="ml-auto">
                {pendingTasks.reduce((acc, task) => acc + task.count, 0)}
              </Badge>
            </div>

            <motion.div
              variants={containerVariants}
              initial="hidden"
              animate="visible"
              className="space-y-3"
            >
              {pendingTasks.map((task) => (
                <motion.div
                  key={task.id}
                  variants={itemVariants}
                  whileHover={{ scale: 1.02, x: 5 }}
                  className="p-3 sm:p-4 bg-white/60 backdrop-blur-md rounded-lg sm:rounded-xl border border-white/30 shadow-lg hover:shadow-xl transition-all cursor-pointer active:scale-[0.98]"
                >
                  <div className="flex items-start gap-3">
                    <div className={`w-8 h-8 sm:w-10 sm:h-10 rounded-full flex items-center justify-center flex-shrink-0 ${task.type === "grade" ? "bg-[#7E0B0B]/10 text-[#7E0B0B]" :
                        task.type === "review" ? "bg-[#204B62]/10 text-[#204B62]" :
                          task.type === "feedback" ? "bg-[#C2922E]/10 text-[#C2922E]" :
                            "bg-[#00843D]/10 text-[#00843D]"
                      }`}>
                      {task.type === "grade" && <ClipboardCheck className="w-4 h-4 sm:w-5 sm:h-5" />}
                      {task.type === "review" && <FileText className="w-4 h-4 sm:w-5 sm:h-5" />}
                      {task.type === "feedback" && <MessageSquare className="w-4 h-4 sm:w-5 sm:h-5" />}
                      {task.type === "message" && <MessageSquare className="w-4 h-4 sm:w-5 sm:h-5" />}
                    </div>

                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-2 mb-1">
                        <p className="font-medium text-[#333333] text-sm sm:text-base">
                          {task.title}
                        </p>
                        <Badge
                          className={`text-[10px] sm:text-xs flex-shrink-0 ${task.priority === "high" ? "bg-red-500" :
                              task.priority === "medium" ? "bg-orange-500" :
                                "bg-blue-500"
                            } text-white`}
                        >
                          {task.count}
                        </Badge>
                      </div>
                      <p className="text-xs sm:text-sm text-[#666666] mb-2">
                        {task.course}
                      </p>
                      <div className="flex items-center justify-between">
                        <span className="text-[10px] sm:text-xs text-[#666666]">
                          Due: {task.dueDate}
                        </span>
                        <Button
                          size="sm"
                          variant="ghost"
                          className="h-6 sm:h-7 px-2 text-xs text-[#00843D] hover:bg-[#00843D]/10"
                        >
                          Review →
                        </Button>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </Card>

          {/* Student Performance Overview */}
          <Card className="p-4 sm:p-5 md:p-6 bg-white/40 backdrop-blur-xl border border-white/20 shadow-xl rounded-xl sm:rounded-2xl">
            <div className="flex items-center gap-2 mb-4 sm:mb-5">
              <BarChart3 className="w-5 h-5 text-[#7E0B0B]" />
              <h2 className="text-lg sm:text-xl font-semibold text-[#333333]">
                Student Performance Overview
              </h2>
            </div>

            <motion.div
              variants={containerVariants}
              initial="hidden"
              animate="visible"
              className="space-y-3 sm:space-y-4"
            >
              {studentPerformance.map((perf, index) => (
                <motion.div
                  key={index}
                  variants={itemVariants}
                  className="space-y-2"
                >
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-[#333333] font-medium">{perf.status}</span>
                    <span className="text-[#666666]">{perf.count} students ({perf.percentage}%)</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2.5">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${perf.percentage}%` }}
                      transition={{ duration: 1, delay: index * 0.1 }}
                      className={`${perf.color} h-2.5 rounded-full`}
                    />
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </Card>
        </motion.div>

        {/* Right Column - Schedule and Activity */}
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
                    <div className={`w-8 h-8 sm:w-10 sm:h-10 rounded-full flex items-center justify-center flex-shrink-0 ${item.type === "live" ? "bg-red-100 text-red-600" : "bg-blue-100 text-blue-600"
                      }`}>
                      <Video className="w-4 h-4 sm:w-5 sm:h-5" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="font-semibold text-[#333333] text-sm sm:text-base mb-0.5">
                        {item.course}
                      </p>
                      <p className="text-xs sm:text-sm text-[#666666] mb-1">
                        {item.batch} • {item.students} students
                      </p>
                      <p className="text-xs sm:text-sm text-[#666666] flex items-center gap-1">
                        <Clock className="w-3 h-3" />
                        {item.time}
                      </p>
                    </div>
                    {item.type === "live" && (
                      <Badge className="bg-gradient-to-r from-red-500 to-red-600 text-white text-[10px] sm:text-xs animate-pulse">
                        Now
                      </Badge>
                    )}
                  </div>
                  <Button
                    size="sm"
                    className={`w-full mt-2 h-7 sm:h-8 text-xs ${item.type === "live"
                        ? "bg-[#7E0B0B] hover:bg-[#7E0B0B]/90"
                        : "bg-[#00843D] hover:bg-[#00843D]/90"
                      } text-white`}
                  >
                    {item.type === "live" ? "Join Now" : "View Details"}
                  </Button>
                </motion.div>
              ))}
            </motion.div>
          </Card>

          {/* Recent Student Activity */}
          <Card className="p-4 sm:p-5 md:p-6 bg-white/40 backdrop-blur-xl border border-white/20 shadow-xl rounded-xl sm:rounded-2xl">
            <div className="flex items-center gap-2 mb-3 sm:mb-4">
              <TrendingUp className="w-4 h-4 sm:w-5 sm:h-5 text-[#870A5A]" />
              <h2 className="text-lg sm:text-xl font-semibold text-[#333333]">
                Recent Activity
              </h2>
            </div>

            <motion.div
              variants={containerVariants}
              initial="hidden"
              animate="visible"
              className="space-y-2.5 sm:space-y-3"
            >
              {recentActivity.map((activity) => (
                <motion.div
                  key={activity.id}
                  variants={itemVariants}
                  whileHover={{ scale: 1.03 }}
                  className="flex items-start gap-3 p-3 bg-white/60 backdrop-blur-md rounded-lg sm:rounded-xl border border-white/30 shadow-lg hover:shadow-xl transition-all cursor-pointer active:scale-[0.98]"
                >
                  <motion.div
                    whileHover={{ rotate: 360 }}
                    transition={{ duration: 0.6 }}
                    className={`w-8 h-8 sm:w-10 sm:h-10 rounded-full flex items-center justify-center flex-shrink-0 ${activity.type === "submission" ? "bg-[#204B62]/10 text-[#204B62]" :
                        activity.type === "completion" ? "bg-[#00843D]/10 text-[#00843D]" :
                          activity.type === "question" ? "bg-[#C2922E]/10 text-[#C2922E]" :
                            "bg-[#C2922E]/10 text-[#C2922E]"
                      }`}
                  >
                    {activity.type === "submission" && <FileText className="w-4 h-4 sm:w-5 sm:h-5" />}
                    {activity.type === "completion" && <ClipboardCheck className="w-4 h-4 sm:w-5 sm:h-5" />}
                    {activity.type === "question" && <MessageSquare className="w-4 h-4 sm:w-5 sm:h-5" />}
                    {activity.type === "achievement" && <Award className="w-4 h-4 sm:w-5 sm:h-5" />}
                  </motion.div>
                  <div className="flex-1 min-w-0">
                    <p className="font-medium text-[#333333] text-xs sm:text-sm truncate">
                      {activity.student}
                    </p>
                    <p className="text-xs text-[#666666] truncate">
                      {activity.action}
                    </p>
                    <p className="text-[10px] sm:text-xs text-[#666666] mt-0.5">
                      {activity.course} • {activity.time}
                    </p>
                  </div>
                </motion.div>
              ))}
            </motion.div>

            <Button
              variant="outline"
              className="w-full mt-3 sm:mt-4 border-[#00843D] text-[#00843D] hover:bg-[#00843D]/10 text-xs sm:text-sm"
            >
              View All Activity
            </Button>
          </Card>
        </motion.div>
      </div>
    </div>
  );
}
