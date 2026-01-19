import {
  LayoutDashboard,
  BookOpen,
  Users,
  GraduationCap,
  Users2,
  BarChart3,
  Calendar,
  Sparkles,
  CreditCard,
  Settings,
  FileText,
  FolderOpen,
  X
} from "lucide-react";
import { Link, useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { useAuth } from "../../contexts/AuthContext";
import logo from '../../assets/logo.jpeg';
import { useAcademyLogo } from "../../hooks/useSettings"

// Define navigation items by role
const navItemsByRole = {
  admin: [
    { icon: LayoutDashboard, label: "Dashboard", path: "/dashboard" },
    { icon: BookOpen, label: "Courses", path: "/dashboard/courses" },
    { icon: Users2, label: "Batches", path: "/dashboard/batches" },
    { icon: GraduationCap, label: "Teachers", path: "/dashboard/teachers" },
    { icon: Users, label: "Students", path: "/dashboard/students" },
    { icon: FileText, label: "Assessments", path: "/dashboard/assessments" },
    { icon: FolderOpen, label: "Resources", path: "/dashboard/resources" },
    { icon: BarChart3, label: "Analytics", path: "/dashboard/analytics" },
    { icon: Calendar, label: "Schedule", path: "/dashboard/schedule" },
    { icon: Sparkles, label: "Events", path: "/dashboard/events" },
    { icon: CreditCard, label: "Payments", path: "/dashboard/payments" },
    { icon: Settings, label: "Settings", path: "/dashboard/settings" },
  ],
  teacher: [
    { icon: LayoutDashboard, label: "Dashboard", path: "/dashboard" },
    { icon: BookOpen, label: "Courses", path: "/dashboard/courses" },
    { icon: Users2, label: "Batches", path: "/dashboard/batches" },
    { icon: Users, label: "Students", path: "/dashboard/students" },
    { icon: FileText, label: "Assessments", path: "/dashboard/assessments" },
    { icon: FolderOpen, label: "Resources", path: "/dashboard/resources" },
    { icon: Calendar, label: "Schedule", path: "/dashboard/schedule" },
    { icon: Settings, label: "Settings", path: "/dashboard/settings" },
  ],
  student: [
    { icon: LayoutDashboard, label: "Dashboard", path: "/dashboard" },
    { icon: BookOpen, label: "My Courses", path: "/dashboard/courses" },
    { icon: Users2, label: "Batches", path: "/dashboard/batches" },
    { icon: FileText, label: "Assessments", path: "/dashboard/student/assessments" },
    { icon: FolderOpen, label: "Resources", path: "/dashboard/resources" },
    { icon: Calendar, label: "Schedule", path: "/dashboard/schedule" },
    { icon: Sparkles, label: "Events", path: "/dashboard/events" },
    { icon: Settings, label: "Settings", path: "/dashboard/settings" },
  ],
};

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
}

export function Sidebar({ isOpen, onClose }: SidebarProps) {
  const location = useLocation();
  const { profile } = useAuth();
  const { data: logoUrlFromDb } = useAcademyLogo(); // Fetch logo from database

  // Use logo from database, fallback to local logo
  const logoUrl = logoUrlFromDb || logo;

  const navItems = profile?.role ? navItemsByRole[profile.role] : [];

  const itemVariants = {
    hidden: { x: -20, opacity: 0 },
    visible: {
      x: 0,
      opacity: 1,
      transition: {
        type: "spring" as const,
        stiffness: 300,
        damping: 24
      }
    }
  };

  return (
    <>
      {/* Desktop Sidebar - Collapsible (icons stay visible) */}
      <motion.aside
        initial={false}
        animate={{ width: isOpen ? 256 : 80 }}
        transition={{ duration: 0.3, ease: "easeInOut" }}
        className="hidden lg:flex min-h-screen bg-gradient-to-b from-[#004F24] via-[#00843D] to-[#004F24] text-white shadow-2xl flex-col fixed left-0 top-0 bottom-0 z-20 backdrop-blur-xl border-r rounded-r-2xl border-white/10"
      >
        <SidebarContent
          location={location}
          itemVariants={itemVariants}
          onItemClick={() => { }}
          navItems={navItems}
          profile={profile}
          isOpen={isOpen}
          logoUrl={logoUrl}
        />
      </motion.aside>

      {/* Mobile Sidebar - Slide in/out */}
      <AnimatePresence>
        {isOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              onClick={onClose}
              className="lg:hidden fixed inset-0 bg-black/50 backdrop-blur-sm z-30 rounded-r-2xl"
              aria-hidden="true"
            />

            {/* Mobile Sidebar */}
            <motion.aside
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ type: "spring", stiffness: 300, damping: 30 }}
              className="lg:hidden w-64 min-h-screen bg-gradient-to-b from-[#004F24] via-[#00843D] to-[#004F24] text-white shadow-2xl flex flex-col fixed left-0 top-0 bottom-0 z-40 backdrop-blur-xl border-r rounded-r-2xl border-white/10"
            >
              {/* Close Button */}
              <div className="absolute top-4 right-4 z-50">
                <motion.button
                  whileHover={{ scale: 1.1, rotate: 90 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={onClose}
                  className="p-2 bg-white/10 rounded-lg hover:bg-white/20 transition-colors"
                  aria-label="Close sidebar"
                >
                  <X className="w-5 h-5" />
                </motion.button>
              </div>

              <SidebarContent
                location={location}
                itemVariants={itemVariants}
                onItemClick={onClose}
                navItems={navItems}
                profile={profile}
                isOpen={true}
                logoUrl={logoUrl}
              />
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  );
}

interface SidebarContentProps {
  location: { pathname: string };
  itemVariants: {
    hidden: { x: number; opacity: number };
    visible: {
      x: number;
      opacity: number;
      transition: {
        type: "spring";
        stiffness: number;
        damping: number;
      };
    };
  };
  onItemClick: () => void;
  navItems: Array<{
    icon: any;
    label: string;
    path: string;
  }>;
  profile: any;
  isOpen: boolean;
  logoUrl: string;
}

function SidebarContent({
  location,
  itemVariants,
  onItemClick,
  navItems,
  profile,
  isOpen,
  logoUrl
}: SidebarContentProps) {
  const getRoleDisplayName = (role: string) => {
    const roleNames = {
      admin: 'Administrator',
      teacher: 'Teacher',
      student: 'Student'
    };
    return roleNames[role as keyof typeof roleNames] || role;
  };

  return (
    <>
      {/* Logo Section */}
      <motion.div className="p-3 border-b border-white/10 bg-white/5 backdrop-blur-md overflow-hidden rounded-2xl">
        <div className="flex items-center gap-3">
          <motion.div
            whileHover={{ scale: 1.1, rotate: 5 }}
            transition={{ type: "spring", stiffness: 400, damping: 10 }}
            className="w-12 h-12 bg-gradient-to-br from-[#00843D] to-[#004F24] rounded-xl flex items-center justify-center overflow-hidden shadow-lg ring-2 ring-white/20 flex-shrink-0"
          >
            <img
              src={logoUrl}
              alt="Islamic Academy Logo"
              className="w-full h-full object-cover"
              onError={(e) => {
                e.currentTarget.src = logo; // Fallback if image fails
              }}
            />
          </motion.div>

          <AnimatePresence>
            {isOpen && (
              <motion.div
                initial={{ opacity: 0, width: 0 }}
                animate={{ opacity: 1, width: "auto" }}
                exit={{ opacity: 0, width: 0 }}
                transition={{ duration: 0.2 }}
              >
                <motion.h1 className="text-lg font-bold text-white whitespace-nowrap">
                  Madeeha
                </motion.h1>
                <motion.p className="text-xs text-white/70 whitespace-nowrap">
                  {profile?.role && getRoleDisplayName(profile.role)}
                </motion.p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </motion.div>

      {/* Navigation */}
      <nav className="flex-1 p-4 space-y-1 overflow-y-auto scrollbar-hide">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive =
            location.pathname === item.path ||
            (item.path === "/dashboard" && location.pathname === "/dashboard");

          return (
            <motion.div
              key={item.path}
              variants={itemVariants}
              whileHover={{ x: isOpen ? 8 : 0 }}
              whileTap={{ scale: 0.95 }}
            >
              <Link
                to={item.path}
                onClick={onItemClick}
                className={`flex items-center ${isOpen ? 'gap-3 px-4' : 'justify-center px-2'} py-3 rounded-xl transition-all relative overflow-hidden group ${isActive
                  ? "bg-gradient-to-r from-[#00843D] to-[#00662F] text-white shadow-lg shadow-[#00843D]/30"
                  : "text-white/80 hover:bg-white/10 hover:text-white"
                  }`}
                title={!isOpen ? item.label : undefined}
              >
                {isActive && isOpen && (
                  <motion.div
                    layoutId="activeTab"
                    className="absolute left-0 top-0 bottom-0 w-1 bg-white rounded-r-full"
                    initial={false}
                    transition={{ type: "spring", stiffness: 500, damping: 30 }}
                  />
                )}

                <div className="absolute inset-0 bg-gradient-to-r from-white/0 via-white/5 to-white/0 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                <motion.div
                  whileHover={{ rotate: [0, -10, 10, 0] }}
                  transition={{ duration: 0.5 }}
                  className="flex-shrink-0"
                >
                  <Icon className="w-5 h-5 relative z-10" />
                </motion.div>

                <AnimatePresence>
                  {isOpen && (
                    <motion.span
                      initial={{ opacity: 0, width: 0 }}
                      animate={{ opacity: 1, width: "auto" }}
                      exit={{ opacity: 0, width: 0 }}
                      transition={{ duration: 0.2 }}
                      className="relative z-10 font-medium whitespace-nowrap"
                    >
                      {item.label}
                    </motion.span>
                  )}
                </AnimatePresence>

                {isActive && isOpen && (
                  <motion.div
                    className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent"
                    initial={{ x: "-100%" }}
                    animate={{ x: "100%" }}
                    transition={{
                      repeat: Infinity,
                      duration: 2,
                      ease: "linear"
                    }}
                  />
                )}
              </Link>
            </motion.div>
          );
        })}
      </nav>

      {/* Footer */}
      <motion.div className="p-4 border-t border-white/10 bg-white/5 backdrop-blur-md rounded-br-2xl" />
    </>
  );
}
