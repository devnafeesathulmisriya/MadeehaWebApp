// import { useState } from "react";
// import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
// import { AuthProvider, useAuth } from "./contexts/AuthContext";
// import ProtectedRoute from "./components/layout/ProtectedRoute";
// import { Sidebar } from "./components/layout/Sidebar";
// import { Navbar } from "./components/layout/Navbar";
// import { Dashboard } from "./pages/Dashboard";
// import { Courses } from "./pages/course/Courses";
// import { Teachers } from "./pages/teacher/Teachers";
// import { Students } from "./pages/student/Students";
// import { BatchesList } from "./pages/batches/BatchesList";
// import { BatchOverview } from "./pages/BatchOverview";
// import { ClassSession } from "./pages/classsession/ClassSession";
// import { EndClassSummary } from "./pages/EndClassSummary";
// import { Assessments } from "./pages/assessment/Assessments";
// import { Resources } from "./pages/resources/Resources";
// import { Analytics } from "./pages/Analytics";
// import  Schedule  from "./pages/schedule/Schedule";
// import { Events } from "./pages/events/Events";
// import { Payments } from "./pages/payments/Payments";
// import { Settings } from "./pages/settings/Settings";
// import { motion, AnimatePresence } from "framer-motion";
// import Login from "./pages/Login";
// import { LessonsArchive } from "./pages/lessons/LessonsArichive";
// import { QueryClient, QueryClientProvider } from "@tanstack/react-query";   // ← ADD THIS
// import { StudentAssessments } from "./pages/assessment/StudentAssessments";
// import SessionTracker from "./components/layout/SessionTracker";
// import { StudentDashboard } from "./pages/StudentDashboard"; // ← ADD THIS

// const queryClient = new QueryClient(); // ← ADD THIS

// // Layout component for authenticated routes
// function AuthenticatedLayout() {
//   const [sidebarOpen, setSidebarOpen] = useState(false);
//   const { profile } = useAuth();

//   const toggleSidebar = () => setSidebarOpen(!sidebarOpen);
//   const closeSidebar = () => setSidebarOpen(false);

//   if (!profile) {
//     return (
//       <div className="h-screen w-screen flex items-center justify-center bg-gradient-to-br from-purple-50 via-pink-50 to-teal-50">
//         <div className="flex flex-col items-center gap-4">
//           <div className="w-16 h-16 border-4 border-[#870A5A] border-t-transparent rounded-full animate-spin"></div>
//           <p className="text-gray-600 font-medium">Loading profile...</p>
//         </div>
//       </div>
//     );
//   }

//   return (
//     <div className="flex min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-teal-50">
//       {/* Mobile Overlay */}
//       <AnimatePresence>
//         {sidebarOpen && (
//           <motion.div
//             initial={{ opacity: 0 }}
//             animate={{ opacity: 1 }}
//             exit={{ opacity: 0 }}
//             transition={{ duration: 0.3 }}
//             onClick={closeSidebar}
//             className="fixed inset-0 bg-black/50 backdrop-blur-sm z-30 lg:hidden"
//             aria-hidden="true"
//           />
//         )}
//       </AnimatePresence>

//       <Sidebar isOpen={sidebarOpen} onClose={closeSidebar} />
//       <SessionTracker />

//       <div className="flex-1 flex flex-col lg:ml-64">
//         <Navbar onMenuClick={toggleSidebar} />
//         <main className="flex-1 overflow-y-auto">
//           <Routes>
//             <Route path="/" element={<Dashboard />} />
//             <Route path="/courses" element={<Courses />} />
//             <Route path="/course/:id" element={<Courses />} />
//             <Route path="/batch/:id" element={<BatchOverview />} />
//             <Route path="/batch/:id/class" element={<ClassSession />} />
//             <Route path="/batch/:id/lessons" element={<LessonsArchive />} />
//             <Route path="/assessments" element={<Assessments />} />
//             <Route path="/student/assessments" element={<StudentAssessments />} />
//             <Route path="/resources" element={<Resources />} />
//             <Route path="/schedule" element={<Schedule />} />
//             <Route path="/settings" element={<Settings />} />
//             <Route path="/batches" element={<BatchesList />} />

//             {/* Admin Only Routes */}
//             {profile.role === 'admin' && (
//               <>
//                 <Route path="/teachers" element={<Teachers />} />
//                 <Route path="/students" element={<Students />} />

//                 <Route path="/batch/:id/class/end" element={<EndClassSummary />} />
//                 <Route path="/analytics" element={<Analytics />} />
//                 <Route path="/events" element={<Events />} />
//                 <Route path="/payments" element={<Payments />} />
//               </>
//             )}

//             {/* Teacher Only Routes */}
//             {profile.role === 'teacher' && (
//               <>
//                 <Route path="/students" element={<Students />} />
//                 <Route path="/batches" element={<BatchesList />} />
//                 <Route path="/batch/:id/class/end" element={<EndClassSummary />} />
//               </>
//             )}

//             {/* Student Only Routes */}
//             {profile.role === 'student' && (
//               <Route path="/events" element={<Events />} />
//             )}

//             <Route path="*" element={<Navigate to="/" replace />} />
//           </Routes>
//         </main>
//       </div>
//     </div>
//   );
// }

// // Main App component
// export default function App() {
//   return (
//     <QueryClientProvider client={queryClient}>
//     <BrowserRouter>
//       <AuthProvider>
//         <Routes>
//           <Route path="/login" element={<Login />} />

//           <Route
//             path="/dashboard/*"
//             element={
//               <ProtectedRoute>
//                 <AuthenticatedLayout />
//               </ProtectedRoute>
//             }
//           />

//           <Route path="/" element={<Navigate to="/login" replace />} />
//           <Route path="*" element={<Navigate to="/login" replace />} />
//         </Routes>
//       </AuthProvider>
//     </BrowserRouter>
//     </QueryClientProvider>
//   );

// }

import { useState } from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { AuthProvider, useAuth } from "./contexts/AuthContext";
import ProtectedRoute from "./components/layout/ProtectedRoute";
import { Sidebar } from "./components/layout/Sidebar";
import { Navbar } from "./components/layout/Navbar";
import { Dashboard } from "./pages/Dashboard";
import { StudentDashboard } from "./pages/dashboard/studentdashboard";
import { Courses } from "./pages/course/Courses";
import { Teachers } from "./pages/teacher/Teachers";
import { Students } from "./pages/student/Students";
import { BatchesList } from "./pages/batches/BatchesList";
import { BatchOverview } from "./pages/BatchOverview";
import { ClassSession } from "./pages/classsession/ClassSession";
import { EndClassSummary } from "./pages/EndClassSummary";
import { Assessments } from "./pages/assessment/Assessments";
import { Resources } from "./pages/resources/Resources";
import { Analytics } from "./pages/Analytics";
import Schedule from "./pages/schedule/Schedule";
import { Events } from "./pages/events/Events";
import { Payments } from "./pages/payments/Payments";
import { Settings } from "./pages/settings/Settings";
import { motion, AnimatePresence } from "framer-motion";
import Login from "./pages/Login";
import { LessonsArchive } from "./pages/lessons/LessonsArichive";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { StudentAssessments } from "./pages/assessment/StudentAssessments";
import SessionTracker from "./components/layout/SessionTracker";
import { TeacherDashboard } from "./pages/dashboard/teacherdashboard";
import { ToasterProvider } from "./components/ui/toaster";
import { useEffect } from "react";

const queryClient = new QueryClient();

// Layout component for authenticated routes
function AuthenticatedLayout() {
  // Initialize based on screen size
  const [sidebarOpen, setSidebarOpen] = useState(typeof window !== 'undefined' && window.innerWidth >= 1024);
  const { profile } = useAuth();

  // Handle responsive sidebar state on window resize
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 1024) {
        setSidebarOpen(true); // Open on desktop
      } else {
        setSidebarOpen(false); // Close on mobile
      }
    };

    handleResize(); // Initial check
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const toggleSidebar = () => setSidebarOpen(!sidebarOpen);
  const closeSidebar = () => setSidebarOpen(false);

  if (!profile) {
    return (
      <div className="h-screen w-screen flex items-center justify-center bg-gradient-to-br from-green-50 via-amber-50 to-emerald-50">
        <div className="flex flex-col items-center gap-4">
          <div className="w-16 h-16 border-4 border-[#00843D] border-t-transparent rounded-full animate-spin"></div>
          <p className="text-gray-600 font-medium">Loading profile...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="flex min-h-screen bg-gradient-to-br from-green-50 via-amber-50 to-emerald-50">
      {/* Mobile Overlay */}
      <AnimatePresence>
        {sidebarOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            onClick={closeSidebar}
            className="fixed inset-0 bg-black/50 backdrop-blur-sm z-30 lg:hidden"
            aria-hidden="true"
          />
        )}
      </AnimatePresence>

      <Sidebar isOpen={sidebarOpen} onClose={closeSidebar} />
      <SessionTracker />

      {/* FIXED: Dynamic margin-left based on sidebar state */}
      <div
        className={`flex-1 flex flex-col transition-all duration-300 ease-in-out ${sidebarOpen ? 'lg:ml-64' : 'lg:ml-20'
          }`}
      >
        <Navbar onMenuClick={toggleSidebar} />
        <main className="flex-1 overflow-y-auto  w-full max-w-full overflow-x-hidden">
          <Routes>
            {/* Role-based Dashboard */}
            <Route
              path="/"
              element={
                profile.role === 'student' ? <StudentDashboard /> :
                  profile.role === 'teacher' ? <TeacherDashboard /> :
                    <Dashboard /> // Admin Dashboard
              }
            />

            {/* Common Routes - Available to all roles */}
            <Route path="/courses" element={<Courses />} />
            <Route path="/course/:id" element={<Courses />} />
            <Route path="/resources" element={<Resources />} />
            <Route path="/schedule" element={<Schedule />} />
            <Route path="/settings" element={<Settings />} />
            <Route path="/events" element={<Events />} />
            <Route path="/batch/:id/class" element={<ClassSession />} />

            {/* Admin & Teacher Routes */}
            {(profile.role === 'admin' || profile.role === 'teacher') && (
              <>
                <Route path="/batch/:id" element={<BatchOverview />} />

                <Route path="/batch/:id/lessons" element={<LessonsArchive />} />
                <Route path="/batch/:id/class/end" element={<EndClassSummary />} />
                <Route path="/batches" element={<BatchesList />} />
                <Route path="/assessments" element={<Assessments />} />
                <Route path="/students" element={<Students />} />
              </>
            )}

            {/* Admin Only Routes */}
            {profile.role === 'admin' && (
              <>
                <Route path="/teachers" element={<Teachers />} />
                <Route path="/analytics" element={<Analytics />} />
                <Route path="/payments" element={<Payments />} />
              </>
            )}

            {/* Student Only Routes */}
            {profile.role === 'student' && (
              <>
                <Route path="/student/assessments" element={<StudentAssessments />} />

                <Route path="/batches" element={<BatchesList />} />
                <Route path="/batch/:id" element={<BatchOverview />} />
              </>
            )}

            {/* Catch all - redirect to home */}
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </main>
      </div>
    </div>
  );
}

// Main App component
export default function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <ToasterProvider>
        <BrowserRouter>
          <AuthProvider>
            <Routes>
              <Route path="/login" element={<Login />} />

              <Route
                path="/dashboard/*"
                element={
                  <ProtectedRoute>
                    <AuthenticatedLayout />
                  </ProtectedRoute>
                }
              />

              <Route path="/" element={<Navigate to="/login" replace />} />
              <Route path="*" element={<Navigate to="/login" replace />} />
            </Routes>
          </AuthProvider>
        </BrowserRouter>
      </ToasterProvider>
    </QueryClientProvider>
  );
}