import { Users, GraduationCap, BookOpen, Users2, Plus, ArrowRight, Clock, TrendingUp } from "lucide-react";
import { StatCard } from "../components/dashboard/StatCard";
import { Card } from "../components/ui/card";
import { Button } from "../components/ui/button";
import { IslamicPattern } from "../components/patterns/IslamicPattern";
import { Badge } from "../components/ui/badge";
import { motion, Variants } from "framer-motion";


export function Dashboard() {
  const recentActivities = [
    { id: 1, action: "New enrollment", detail: "Sarah Ali joined Advanced Tajweed", time: "5 min ago", type: "enrollment" },
    { id: 2, action: "Course completed", detail: "Ahmed Khan completed Arabic Level 2", time: "1 hour ago", type: "completion" },
    { id: 3, action: "Payment received", detail: "$300 from Fatima Hassan", time: "2 hours ago", type: "payment" },
    { id: 4, action: "New teacher", detail: "Dr. Ibrahim added to faculty", time: "3 hours ago", type: "teacher" },
    { id: 5, action: "Batch created", detail: "Morning Quran Studies - Batch 5", time: "5 hours ago", type: "batch" },
  ];


  const upcomingClasses = [
    { id: 1, course: "Quran Recitation", teacher: "Sheikh Ahmad", time: "09:00 AM", students: 24 },
    { id: 2, course: "Arabic Grammar", teacher: "Ustadh Yusuf", time: "11:00 AM", students: 18 },
    { id: 3, course: "Islamic History", teacher: "Dr. Aisha", time: "02:00 PM", students: 32 },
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
    <div className="p-3 sm:p-4 md:p-6 space-y-4 sm:space-y-5 md:space-y-6 relative min-h-screen bg-transparent">
      {/* Background Pattern - Hidden on mobile for better performance */}
      <IslamicPattern className="fixed top-0 right-0 w-64 h-64 sm:w-80 sm:h-80 md:w-96 md:h-96 text-[#00843D]/10 pointer-events-none opacity-0 sm:opacity-100" />


      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 sm:gap-4"
      >
        <div className="w-full sm:w-auto">
          <h1 className="text-xl sm:text-2xl md:text-3xl font-bold text-[#333333] mb-1 sm:mb-2">
            Dashboard Overview
          </h1>
          <p className="text-sm sm:text-base text-[#666666]">
            Welcome back! Here's what's happening today.
          </p>
        </div>

        {/* Action Buttons - Stack on mobile, horizontal on tablet+ */}
        <div className="flex flex-row w-full sm:w-auto gap-2 sm:gap-3">
          <motion.div
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="flex-1 sm:flex-none"
          >
            <Button className="w-full sm:w-auto bg-[#7E0B0B] hover:bg-[#7E0B0B]/90 text-white shadow-lg text-sm sm:text-base py-2 sm:py-2.5 px-3 sm:px-4">
              <Plus className="w-3.5 h-3.5 sm:w-4 sm:h-4 mr-1.5 sm:mr-2" />
              <span className="hidden xs:inline">Add Teacher</span>
              <span className="xs:hidden">Teacher</span>
            </Button>
          </motion.div>
          <motion.div
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="flex-1 sm:flex-none"
          >
            <Button className="w-full sm:w-auto bg-[#00843D] hover:bg-[#00843D]/90 text-white shadow-lg text-sm sm:text-base py-2 sm:py-2.5 px-3 sm:px-4">
              <Plus className="w-3.5 h-3.5 sm:w-4 sm:h-4 mr-1.5 sm:mr-2" />
              <span className="hidden xs:inline">Create Course</span>
              <span className="xs:hidden">Course</span>
            </Button>
          </motion.div>
        </div>
      </motion.div>


      {/* Stats Grid - 2 columns on mobile, 4 on larger screens */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 md:gap-6"
      >
        <motion.div variants={itemVariants}>
          <StatCard
            title="Total Students"
            value="1,248"
            icon={Users}
            color="maroon"
          />
        </motion.div>
        <motion.div variants={itemVariants}>
          <StatCard
            title="Active Teachers"
            value="42"
            icon={GraduationCap}
            color="purple"
          />
        </motion.div>
        <motion.div variants={itemVariants}>
          <StatCard
            title="Total Courses"
            value="86"
            icon={BookOpen}
            color="teal"
          />
        </motion.div>
        <motion.div variants={itemVariants}>
          <StatCard
            title="Active Batches"
            value="24"
            icon={Users2}
            color="maroon"
          />
        </motion.div>
      </motion.div>


      {/* Main Content Grid - Stack on mobile, side-by-side on desktop */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 sm:gap-5 md:gap-6">

        {/* Recent Activity */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="lg:col-span-2 order-2 lg:order-1"
        >
          <Card className="p-4 sm:p-5 md:p-6 bg-white/40 backdrop-blur-xl border border-white/20 shadow-xl rounded-xl sm:rounded-2xl">
            <div className="flex items-center justify-between mb-4 sm:mb-5 md:mb-6">
              <h2 className="text-lg sm:text-xl font-semibold text-[#333333]">
                Recent Activity
              </h2>
              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                <Button
                  variant="ghost"
                  className="text-[#00843D] hover:text-[#00843D]/80 hover:bg-white/50 text-xs sm:text-sm px-2 sm:px-3 py-1.5 sm:py-2"
                >
                  <span className="hidden sm:inline">View All</span>
                  <ArrowRight className="w-3.5 h-3.5 sm:w-4 sm:h-4 sm:ml-2" />
                </Button>
              </motion.div>
            </div>

            <motion.div
              variants={containerVariants}
              initial="hidden"
              animate="visible"
              className="space-y-3 sm:space-y-4"
            >
              {recentActivities.map((activity) => (
                <motion.div
                  key={activity.id}
                  variants={itemVariants}
                  whileHover={{ scale: 1.02, x: 5 }}
                  className="flex items-start gap-3 sm:gap-4 p-3 sm:p-4 bg-white/60 backdrop-blur-md rounded-lg sm:rounded-xl border border-white/30 shadow-lg hover:shadow-xl transition-all cursor-pointer active:scale-[0.98]"
                >
                  <motion.div
                    whileHover={{ rotate: 360 }}
                    transition={{ duration: 0.6 }}
                    className={`w-8 h-8 sm:w-10 sm:h-10 rounded-full flex items-center justify-center flex-shrink-0 ${activity.type === "enrollment" ? "bg-[#00843D]/10 text-[#00843D]" :
                      activity.type === "completion" ? "bg-green-100 text-green-600" :
                        activity.type === "payment" ? "bg-blue-100 text-blue-600" :
                          activity.type === "teacher" ? "bg-[#7E0B0B]/10 text-[#7E0B0B]" :
                            "bg-[#C2922E]/10 text-[#C2922E]"
                      }`}
                  >
                    {activity.type === "enrollment" && <Users className="w-4 h-4 sm:w-5 sm:h-5" />}
                    {activity.type === "completion" && <TrendingUp className="w-4 h-4 sm:w-5 sm:h-5" />}
                    {activity.type === "payment" && <span className="text-xs sm:text-sm font-bold">$</span>}
                    {activity.type === "teacher" && <GraduationCap className="w-4 h-4 sm:w-5 sm:h-5" />}
                    {activity.type === "batch" && <Users2 className="w-4 h-4 sm:w-5 sm:h-5" />}
                  </motion.div>

                  <div className="flex-1 min-w-0">
                    <p className="font-medium text-[#333333] text-sm sm:text-base truncate sm:whitespace-normal">
                      {activity.action}
                    </p>
                    <p className="text-xs sm:text-sm text-[#666666] truncate sm:whitespace-normal">
                      {activity.detail}
                    </p>
                  </div>

                  <span className="text-[10px] sm:text-xs text-[#666666] bg-white/50 px-1.5 sm:px-2 py-0.5 sm:py-1 rounded-full whitespace-nowrap flex-shrink-0">
                    {activity.time}
                  </span>
                </motion.div>
              ))}
            </motion.div>
          </Card>
        </motion.div>


        {/* Quick Actions & Upcoming Classes - Show first on mobile */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="space-y-4 sm:space-y-5 md:space-y-6 order-1 lg:order-2"
        >

          {/* Quick Actions */}
          <Card className="p-4 sm:p-5 md:p-6 bg-white/40 backdrop-blur-xl border border-white/20 shadow-xl rounded-xl sm:rounded-2xl">
            <h2 className="text-lg sm:text-xl font-semibold text-[#333333] mb-3 sm:mb-4">
              Quick Actions
            </h2>
            <div className="space-y-2 sm:space-y-3">
              <motion.div whileHover={{ scale: 1.03, x: 5 }} whileTap={{ scale: 0.97 }}>
                <Button className="w-full justify-start bg-[#00843D] hover:bg-[#00843D]/90 text-white shadow-lg text-sm sm:text-base py-2.5 sm:py-3 px-3 sm:px-4 h-auto">
                  <Plus className="w-4 h-4 sm:w-5 sm:h-5 mr-2 sm:mr-3 flex-shrink-0" />
                  <span>Create New Course</span>
                </Button>
              </motion.div>
              <motion.div whileHover={{ scale: 1.03, x: 5 }} whileTap={{ scale: 0.97 }}>
                <Button className="w-full justify-start bg-[#7E0B0B] hover:bg-[#7E0B0B]/90 text-white shadow-lg text-sm sm:text-base py-2.5 sm:py-3 px-3 sm:px-4 h-auto">
                  <Plus className="w-4 h-4 sm:w-5 sm:h-5 mr-2 sm:mr-3 flex-shrink-0" />
                  <span>Add Teacher</span>
                </Button>
              </motion.div>
              <motion.div whileHover={{ scale: 1.03, x: 5 }} whileTap={{ scale: 0.97 }}>
                <Button className="w-full justify-start bg-[#004F24] hover:bg-[#004F24]/90 text-white shadow-lg text-sm sm:text-base py-2.5 sm:py-3 px-3 sm:px-4 h-auto">
                  <Plus className="w-4 h-4 sm:w-5 sm:h-5 mr-2 sm:mr-3 flex-shrink-0" />
                  <span>Create Batch</span>
                </Button>
              </motion.div>
            </div>
          </Card>


          {/* Upcoming Classes */}
          <Card className="p-4 sm:p-5 md:p-6 bg-white/40 backdrop-blur-xl border border-white/20 shadow-xl rounded-xl sm:rounded-2xl">
            <div className="flex items-center gap-2 mb-3 sm:mb-4">
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
              >
                <Clock className="w-4 h-4 sm:w-5 sm:h-5 text-[#00843D]" />
              </motion.div>
              <h2 className="text-lg sm:text-xl font-semibold text-[#333333]">
                Today's Classes
              </h2>
            </div>

            <motion.div
              variants={containerVariants}
              initial="hidden"
              animate="visible"
              className="space-y-2.5 sm:space-y-3"
            >
              {upcomingClasses.map((classItem) => (
                <motion.div
                  key={classItem.id}
                  variants={itemVariants}
                  whileHover={{ scale: 1.03, x: 5 }}
                  className="p-3 sm:p-4 bg-white/60 backdrop-blur-md rounded-lg sm:rounded-xl border border-white/30 shadow-lg hover:shadow-xl transition-all cursor-pointer active:scale-[0.98]"
                >
                  <div className="flex items-start justify-between mb-2 gap-2">
                    <p className="font-medium text-[#333333] text-sm sm:text-base flex-1 min-w-0">
                      {classItem.course}
                    </p>
                    <Badge className="bg-gradient-to-r from-[#00843D] to-[#004F24] text-white shadow-md text-xs whitespace-nowrap flex-shrink-0">
                      {classItem.time}
                    </Badge>
                  </div>
                  <p className="text-xs sm:text-sm text-[#666666] mb-1.5 sm:mb-2">
                    {classItem.teacher}
                  </p>
                  <p className="text-[10px] sm:text-xs text-[#666666] bg-white/50 inline-block px-2 py-1 rounded-full">
                    {classItem.students} students
                  </p>
                </motion.div>
              ))}
            </motion.div>
          </Card>
        </motion.div>
      </div>
    </div>
  );
}
