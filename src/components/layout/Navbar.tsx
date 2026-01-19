import { Bell, Search, Menu, LogOut, Settings as SettingsIcon, Check } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "../ui/dropdown-menu";
import { Badge } from "../ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "../ui/avatar";
import { motion, AnimatePresence } from "framer-motion";
import { useAuth } from "../../contexts/AuthContext";
import { useState } from "react";
import { useNotifications, useMarkAsRead, useMarkAllAsRead } from "../../hooks/useNotifications";
import { formatDistanceToNow } from "date-fns";

interface NavbarProps {
  onMenuClick: () => void;
}

export function Navbar({ onMenuClick }: NavbarProps) {
  const navigate = useNavigate();
  const { profile, signOut } = useAuth();
  const [loggingOut, setLoggingOut] = useState(false);

  // Notification hooks
  const { data: notifications = [] } = useNotifications();
  const markAsRead = useMarkAsRead();
  const markAllAsRead = useMarkAllAsRead();

  const unreadCount = notifications.filter(n => !n.is_read).length;

  const handleLogout = async () => {
    try {
      setLoggingOut(true);
      await signOut();
      navigate("/login");
    } catch (error) {
      console.error("Logout error:", error);
    } finally {
      setLoggingOut(false);
    }
  };

  const getRoleDisplayName = (role: string) => {
    const roleNames = {
      admin: "Administrator",
      teacher: "Teacher",
      student: "Student",
    };
    return roleNames[role as keyof typeof roleNames] || role;
  };

  const handleNotificationClick = (id: string, isRead: boolean) => {
    if (!isRead) {
      markAsRead.mutate(id);
    }
    // You can add navigation logic here based on notification type if needed
  };

  return (
    <motion.header
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ type: "spring", stiffness: 100, damping: 20 }}
      className="bg-white/40 backdrop-blur-xl border-b border-white/20 px-6 py-4 sticky top-0 z-10 shadow-xl w-full"
    >
      <div className="flex items-center justify-between gap-4">
        {/* Menu Toggle Button */}
        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          onClick={onMenuClick}
          className="p-2 hover:bg-white/50 rounded-xl transition-colors"
          aria-label="Toggle menu"
        >
          <Menu className="w-6 h-6 text-[#C2922E]" />
        </motion.button>

        {/* Search Bar */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2 }}
          className="flex-1 max-w-xl"
        >
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#C2922E] pointer-events-none z-10" />
            <Input
              type="search"
              placeholder="Search courses, students, teachers..."
              className="pl-10 bg-white/60 backdrop-blur-md border-white/30 focus:border-[#C2922E] focus:bg-white/80 transition-all shadow-lg rounded-xl focus:ring-2 focus:ring-[#C2922E]/20"
            />
          </div>
        </motion.div>

        {/* Right Side Actions */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.3 }}
          className="flex items-center gap-2 sm:gap-4"
        >
          {/* Notifications */}
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <motion.div whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }}>
                <Button
                  variant="ghost"
                  size="icon"
                  className="relative hover:bg-white/50 rounded-xl"
                >
                  <Bell className="w-5 h-5 text-[#C2922E]" />
                  <AnimatePresence>
                    {unreadCount > 0 && (
                      <motion.div
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        exit={{ scale: 0 }}
                        transition={{ type: "spring", stiffness: 500, damping: 15 }}
                      >
                        <Badge className="absolute -top-1 -right-1 w-5 h-5 flex items-center justify-center p-0 bg-gradient-to-r from-[#00843D] to-[#00662F] text-white text-xs shadow-lg">
                          {unreadCount > 99 ? '99+' : unreadCount}
                        </Badge>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </Button>
              </motion.div>
            </DropdownMenuTrigger>
            <DropdownMenuContent
              align="end"
              className="w-80 bg-white/90 backdrop-blur-xl border-white/20 shadow-2xl rounded-xl max-h-[500px] overflow-y-auto"
            >
              <div className="flex items-center justify-between px-2 py-1.5">
                <DropdownMenuLabel className="text-[#333333] font-semibold">
                  Notifications
                </DropdownMenuLabel>
                {unreadCount > 0 && (
                  <Button variant="ghost" size="sm" className="h-6 text-xs text-[#00843D]" onClick={() => markAllAsRead.mutate()}>
                    Mark all read
                  </Button>
                )}
              </div>
              <DropdownMenuSeparator className="bg-white/20" />

              {notifications.length === 0 ? (
                <div className="p-4 text-center text-sm text-gray-500">
                  No notifications yet
                </div>
              ) : (
                notifications.map((notification) => (
                  <DropdownMenuItem
                    key={notification.id}
                    className={`flex-col items-start p-3 hover:bg-white/50 rounded-lg cursor-pointer mb-1 ${!notification.is_read ? 'bg-blue-50/50' : ''}`}
                    onClick={() => handleNotificationClick(notification.id, notification.is_read)}
                  >
                    <div className="flex justify-between w-full">
                      <p className={`text-[#333333] font-medium ${!notification.is_read ? 'font-bold' : ''}`}>
                        {notification.title}
                      </p>
                      {!notification.is_read && <div className="w-2 h-2 rounded-full bg-[#00843D] mt-1.5" />}
                    </div>
                    <p className="text-xs text-[#666666] mt-1">
                      {notification.message}
                    </p>
                    <span className="text-[10px] text-gray-400 mt-2 block">
                      {formatDistanceToNow(new Date(notification.created_at), { addSuffix: true })}
                    </span>
                  </DropdownMenuItem>
                ))
              )}
            </DropdownMenuContent>
          </DropdownMenu>

          {/* User Profile */}
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                <Button
                  variant="ghost"
                  className="flex items-center gap-2 hover:bg-white/50 rounded-xl px-2 sm:px-3"
                >
                  <Avatar className="w-9 h-9 border-2 border-white/30 shadow-lg">
                    <AvatarImage
                      src={profile?.avatar_url || ""}
                      alt={profile?.name || "User"}
                    />
                    <AvatarFallback className="bg-gradient-to-br from-[#00843D] to-[#00662F] text-white font-semibold">
                      {profile?.name?.charAt(0).toUpperCase() || "U"}
                    </AvatarFallback>
                  </Avatar>
                  <div className="text-left hidden md:block">
                    <p className="text-sm text-[#333333] font-medium">
                      {profile?.name || "User"}
                    </p>
                    <p className="text-xs text-[#666666]">
                      {profile?.role && getRoleDisplayName(profile.role)}
                    </p>
                  </div>
                </Button>
              </motion.div>
            </DropdownMenuTrigger>
            <DropdownMenuContent
              align="end"
              className="bg-white/90 backdrop-blur-xl border-white/20 shadow-2xl rounded-xl w-56"
            >
              <DropdownMenuLabel className="text-[#333333] font-semibold">
                <div className="flex flex-col space-y-1">
                  <p className="text-sm font-medium">{profile?.name || "User"}</p>
                  <p className="text-xs text-gray-500 font-normal">{profile?.email}</p>
                </div>
              </DropdownMenuLabel>
              <DropdownMenuSeparator className="bg-white/20" />

              <DropdownMenuItem
                onClick={() => navigate("/settings")}
                className="hover:bg-white/50 rounded-lg cursor-pointer flex items-center gap-2"
              >
                <SettingsIcon className="w-4 h-4" />
                Settings
              </DropdownMenuItem>

              <DropdownMenuSeparator className="bg-white/20" />

              <DropdownMenuItem
                onClick={handleLogout}
                disabled={loggingOut}
                className="text-red-600 hover:bg-red-50 rounded-lg cursor-pointer font-medium flex items-center gap-2"
              >
                <LogOut className="w-4 h-4" />
                {loggingOut ? "Logging out..." : "Logout"}
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </motion.div>
      </div>
    </motion.header>
  );
}
