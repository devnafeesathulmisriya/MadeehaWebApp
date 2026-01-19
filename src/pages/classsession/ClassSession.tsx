import { useState, useEffect } from "react";
import {
  X, Clock, Hand, FileText, Upload, BookOpen,
  Play, Square, Video, Download, Loader2, ChevronLeft, ChevronRight,
  CheckCircle2, XCircle, AlertCircle, Clock3
} from "lucide-react";
import { Button } from "../../components/ui/button";
import { Card } from "../../components/ui/card";
import { Badge } from "../../components/ui/badge";
import { Textarea } from "../../components/ui/textarea";
import { Avatar, AvatarFallback, AvatarImage } from "../../components/ui/avatar";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../../components/ui/tabs";
import { Link, useParams, useNavigate, useBlocker } from "react-router-dom";
import { supabase } from "../../lib/supabaseClient";
import { motion, AnimatePresence } from "framer-motion";

// Hooks & Components
import { useClassSession } from "../../hooks/useClassSession";
import { VideoMeeting } from "./components/VideoMeeting";
import { LessonCanvas } from "./components/LessonCanvas";
import { useAuth } from "../../contexts/AuthContext";

export function ClassSession() {
  const { id } = useParams(); // batchId
  const navigate = useNavigate();
  const { user, profile } = useAuth();
  const {
    students,
    resources,
    isConnected,
    sessionStartTime,
    sessionId,
    toggleHandRaise,
    uploadResource,
    markRemainingAsAbsent
  } = useClassSession(id || '');

  const [isRecording, setIsRecording] = useState(false);
  const [isSessionActive, setIsSessionActive] = useState(false);
  const [loadingSession, setLoadingSession] = useState(true);
  const [currentSessionId, setCurrentSessionId] = useState<string | null>(null);
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [currentTime, setCurrentTime] = useState(new Date());

  const isTeacherOrAdmin = profile?.role === 'teacher' || profile?.role === 'admin';

  // Update current time every second
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  // Calculate attendance stats
  const presentCount = students.filter(s => s.status === 'present').length;
  const lateCount = students.filter(s => s.status === 'late').length;
  const absentCount = students.filter(s => s.status === 'absent').length;

  // Get current student
  const currentStudent = students.find(s => s.userId === user?.id);

  // Get attendance status icon and color
  const getStatusDisplay = (status: string) => {
    switch (status) {
      case 'present':
        return {
          icon: <CheckCircle2 className="w-4 h-4" />,
          color: 'text-green-600',
          bg: 'bg-green-50',
          border: 'border-green-200',
          label: 'Present'
        };
      case 'late':
        return {
          icon: <Clock3 className="w-4 h-4" />,
          color: 'text-orange-600',
          bg: 'bg-orange-50',
          border: 'border-orange-200',
          label: 'Late'
        };
      case 'absent':
        return {
          icon: <XCircle className="w-4 h-4" />,
          color: 'text-red-600',
          bg: 'bg-red-50',
          border: 'border-red-200',
          label: 'Absent'
        };
      case 'excused':
        return {
          icon: <AlertCircle className="w-4 h-4" />,
          color: 'text-blue-600',
          bg: 'bg-blue-50',
          border: 'border-blue-200',
          label: 'Excused'
        };
      default:
        return {
          icon: <XCircle className="w-4 h-4" />,
          color: 'text-gray-600',
          bg: 'bg-gray-50',
          border: 'border-gray-200',
          label: 'Unknown'
        };
    }
  };

  // ============================================
  // NAVIGATION BLOCKING (for teachers/admins)
  // ============================================
  // const blocker = useBlocker(
  //   ({ currentLocation, nextLocation }) =>
  //     isSessionActive &&
  //     isTeacherOrAdmin &&
  //     currentLocation.pathname !== nextLocation.pathname
  // );

  // useEffect(() => {
  //   if (blocker.state === "blocked") {
  //     const shouldLeave = window.confirm(
  //       "⚠️ Class is still active!\n\nPlease end the class before leaving this page.\n\nClick 'Cancel' to stay, or 'OK' to leave anyway (class will remain active)."
  //     );

  //     if (shouldLeave) {
  //       blocker.proceed();
  //     } else {
  //       blocker.reset();
  //     }
  //   }
  // }, [blocker]);

  // ============================================
  // BROWSER CLOSE/RELOAD WARNING
  // ============================================
  useEffect(() => {
    if (!isSessionActive || !isTeacherOrAdmin) return;

    const handleBeforeUnload = (e: BeforeUnloadEvent) => {
      e.preventDefault();
      e.returnValue = 'Class is still active. Are you sure you want to leave?';
      return e.returnValue;
    };

    const handleUnload = async () => {
      // Try to end the session (may not complete if browser closes fast)
      if (currentSessionId) {
        await supabase
          .from('class_sessions')
          .update({
            ended_at: new Date().toISOString(),
            is_active: false,
          })
          .eq('id', currentSessionId);
      }
    };

    window.addEventListener('beforeunload', handleBeforeUnload);
    window.addEventListener('unload', handleUnload);

    return () => {
      window.removeEventListener('beforeunload', handleBeforeUnload);
      window.removeEventListener('unload', handleUnload);
    };
  }, [isSessionActive, isTeacherOrAdmin, currentSessionId]);

  // ============================================
  // CHECK IF SESSION IS ACTIVE
  // ============================================
  useEffect(() => {
    const handleOnline = () => {
      console.log('[ClassSession] Network restored, checking session...');
      if (currentSessionId && isSessionActive) {
        window.location.reload();
      }
    };

    const handleOffline = () => {
      console.log('[ClassSession] Network lost');
      alert('Network connection lost. Class will resume when connection is restored.');
    };

    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);

    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, [currentSessionId, isSessionActive]);

  useEffect(() => {
    if (!id) return;

    const checkSession = async () => {
      console.log('[ClassSession] Checking if session is active for batch:', id);
      setLoadingSession(true);

      const { data, error } = await supabase
        .from('class_sessions')
        .select('id, is_active')
        .eq('batch_id', id)
        .eq('is_active', true)
        .maybeSingle();

      if (error) {
        console.error('[ClassSession] Error checking session:', error);
      }

      if (data) {
        console.log('[ClassSession] ✓ Active session found:', data.id);
        setIsSessionActive(true);
        setCurrentSessionId(data.id);
      } else {
        console.log('[ClassSession] No active session');
        setIsSessionActive(false);
        setCurrentSessionId(null);
      }

      setLoadingSession(false);
    };

    checkSession();

    const channel = supabase
      .channel(`class-session-${id}`)
      .on(
        'postgres_changes',
        {
          event: '*',
          schema: 'public',
          table: 'class_sessions',
          filter: `batch_id=eq.${id}`,
        },
        (payload) => {
          console.log('[ClassSession] Session change detected:', payload);

          if (payload.eventType === 'INSERT' && payload.new.is_active) {
            setIsSessionActive(true);
            setCurrentSessionId(payload.new.id);
          } else if (payload.eventType === 'UPDATE') {
            setIsSessionActive(payload.new.is_active);
            setCurrentSessionId(payload.new.is_active ? payload.new.id : null);
          } else if (payload.eventType === 'DELETE') {
            setIsSessionActive(false);
            setCurrentSessionId(null);
          }
        }
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, [id]);

  // ============================================
  // START CLASS SESSION
  // ============================================
  const handleStartClass = async () => {
    if (!id || !user) return;

    console.log('[ClassSession] Starting class session...');
    setLoadingSession(true);

    try {
      const { data, error } = await supabase
        .from('class_sessions')
        .insert({
          batch_id: id,
          started_at: new Date().toISOString(),
          is_active: true,
          teacher_id: user.id,
          title: 'Live Session',
        })
        .select()
        .single();

      if (error) throw error;

      console.log('[ClassSession] ✓ Session started:', data.id);
      setIsSessionActive(true);
      setCurrentSessionId(data.id);
    } catch (error) {
      console.error('[ClassSession] Error starting session:', error);
      alert('Failed to start class session. Please try again.');
    } finally {
      setLoadingSession(false);
    }
  };

  // ============================================
  // END CLASS SESSION
  // ============================================
  const handleEndClass = async () => {
    if (!currentSessionId) {
      console.warn('[ClassSession] No session to end');
      return;
    }

    const confirmed = window.confirm(
      '⚠️ Are you sure you want to end this class?\n\n• All students will be disconnected\n• Remaining students will be marked absent\n• This action cannot be undone'
    );

    if (!confirmed) return;

    console.log('[ClassSession] Ending class session...');
    setLoadingSession(true);

    try {
      // Mark remaining students as absent
      await markRemainingAsAbsent();

      // End the session
      const { error } = await supabase
        .from('class_sessions')
        .update({
          ended_at: new Date().toISOString(),
          is_active: false,
        })
        .eq('id', currentSessionId);

      if (error) throw error;

      console.log('[ClassSession] ✓ Session ended');
      setIsSessionActive(false);
      setCurrentSessionId(null);

      alert('✅ Class ended successfully!\n\nRedirecting to batches page...');

      setTimeout(() => {
        navigate('/dashboard/batches');
      }, 1500);

    } catch (error) {
      console.error('[ClassSession] Error ending session:', error);
      alert('Failed to end class session. Please try again.');
    } finally {
      setLoadingSession(false);
    }
  };

  // ============================================
  // LOADING STATE
  // ============================================
  if (loadingSession) {
    return (
      <div className="h-screen flex flex-col items-center justify-center bg-transparent">
        <Loader2 className="w-12 h-12 animate-spin text-[#00843D] mb-4" />
        <p className="text-lg text-gray-600">Loading class session...</p>
      </div>
    );
  }

  // ============================================
  // NOT ACTIVE - SHOW START BUTTON (TEACHER/ADMIN)
  // ============================================
  if (!isSessionActive) {
    if (isTeacherOrAdmin) {
      return (
        <div className="h-screen flex flex-col bg-transparent">
          <div className="bg-gradient-to-r from-[#00843D] to-[#00662F] text-white px-6 py-4 flex items-center justify-between shadow-lg">
            <div>
              <h1 className="text-xl font-bold">Class Session</h1>
              <p className="text-sm text-white/80">Ready to start teaching</p>
            </div>
            <Link to={`/dashboard/batches`}>
              <Button variant="outline" className="border-white text-white hover:bg-white/10">
                <X className="w-4 h-4 mr-2" /> Back to Batches
              </Button>
            </Link>
          </div>

          <div className="flex-1 flex flex-col items-center justify-center p-6">
            <Card className="max-w-md w-full p-8 bg-white/60 backdrop-blur-xl border border-white/20 rounded-2xl shadow-2xl text-center">
              <div className="w-20 h-20 bg-gradient-to-br from-[#00843D] to-[#00662F] rounded-full flex items-center justify-center mx-auto mb-6 shadow-lg">
                <Video className="w-10 h-10 text-white" />
              </div>
              <h2 className="text-2xl font-bold text-[#333] mb-3">Start Your Live Class</h2>
              <p className="text-gray-600 mb-8">
                Click the button below to begin the live session. Students will be able to join once you start.
              </p>
              <Button
                onClick={handleStartClass}
                className="w-full bg-gradient-to-r from-[#00843D] to-[#00662F] hover:from-[#00662F] hover:to-[#00843D] text-white text-lg py-6 shadow-lg"
                disabled={loadingSession}
              >
                {loadingSession ? (
                  <>
                    <Loader2 className="w-5 h-5 mr-2 animate-spin" />
                    Starting...
                  </>
                ) : (
                  <>
                    <Play className="w-5 h-5 mr-2" />
                    Start Live Class
                  </>
                )}
              </Button>
            </Card>
          </div>
        </div>
      );
    }

    return (
      <div className="h-screen flex flex-col bg-transparent">
        <div className="bg-gradient-to-r from-[#00843D] to-[#00662F] text-white px-6 py-4 flex items-center justify-between shadow-lg">
          <div>
            <h1 className="text-xl font-bold">Class Session</h1>
            <p className="text-sm text-white/80">Waiting for teacher to start</p>
          </div>
          <Link to={`/dashboard/batches`}>
            <Button variant="outline" className="border-white text-white hover:bg-white/10">
              <X className="w-4 h-4 mr-2" /> Back to Batches
            </Button>
          </Link>
        </div>

        <div className="flex-1 flex flex-col items-center justify-center p-6">
          <Card className="max-w-md w-full p-8 bg-white/60 backdrop-blur-xl border border-white/20 rounded-2xl shadow-2xl text-center">
            <div className="w-20 h-20 bg-gray-200 rounded-full flex items-center justify-center mx-auto mb-6 animate-pulse">
              <Clock className="w-10 h-10 text-gray-500" />
            </div>
            <h2 className="text-2xl font-bold text-[#333] mb-3">Class Not Started Yet</h2>
            <p className="text-gray-600 mb-4">
              Please wait while your teacher prepares the class. You'll be able to join once they start the session.
            </p>
            <div className="flex items-center justify-center gap-2 text-sm text-gray-500">
              <div className="w-2 h-2 bg-yellow-500 rounded-full animate-pulse" />
              Waiting for teacher...
            </div>
          </Card>
        </div>
      </div>
    );
  }

  // ============================================
  // SESSION IS ACTIVE - SHOW FULL CLASS UI
  // ============================================
  return (
    <div className="h-screen flex flex-col bg-[#FFFAF0]">
      {/* Top Bar */}
      <div className="bg-gradient-to-r from-[#00843D] to-[#00662F] text-white px-6 py-4 flex items-center justify-between shadow-lg">
        <div className="flex items-center gap-6">
          <div>
            <h1 className="text-xl font-bold">Live Session</h1>
            <div className="flex items-center gap-2 text-sm text-white/80">
              <span className={`w-2 h-2 rounded-full ${isConnected ? 'bg-green-400 animate-pulse' : 'bg-red-400'}`} />
              {isConnected ? 'Live & Connected' : 'Connecting...'}
            </div>
          </div>
        </div>

        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2 bg-white/10 px-4 py-2 rounded-lg">
            <Clock className="w-5 h-5" />
            <span className="text-lg font-mono">{currentTime.toLocaleTimeString()}</span>
          </div>

          {isTeacherOrAdmin && (
            <Button
              variant="outline"
              className={`border-white/20 text-white ${isRecording ? 'bg-red-500/50' : 'bg-white/10'} hover:bg-white/20`}
              onClick={() => setIsRecording(!isRecording)}
            >
              {isRecording ? <Square className="w-4 h-4 mr-2 fill-white" /> : <Play className="w-4 h-4 mr-2" />}
              {isRecording ? "Stop Recording" : "Start Recording"}
            </Button>
          )}

          {isTeacherOrAdmin ? (
            <Button
              className="bg-red-500 hover:bg-red-600 text-white shadow-lg"
              onClick={handleEndClass}
            >
              <X className="w-4 h-4 mr-2" /> End Class
            </Button>
          ) : (
            <Link to={`/dashboard/batches`}>
              <Button className="bg-white text-[#00843D] hover:bg-white/90">
                <X className="w-4 h-4 mr-2" /> Leave Class
              </Button>
            </Link>
          )}
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex overflow-hidden relative">
        {/* Left Panel (Teaching Area) */}
        <div className={`flex flex-col border-r border-white/20 transition-all duration-300 ${sidebarOpen ? 'w-2/3' : 'w-full'}`}>
          <div className="flex-1 p-6 overflow-y-auto">
            <Tabs defaultValue="video" className="h-full flex flex-col">
              <TabsList className="bg-white/40 backdrop-blur-xl border border-white/20 mb-4 rounded-xl shadow-lg justify-start w-full">
                <TabsTrigger value="video" className="data-[state=active]:bg-[#00843D] data-[state=active]:text-white rounded-lg">
                  <Video className="w-4 h-4 mr-2" /> Live Class
                </TabsTrigger>
                <TabsTrigger value="lesson" className="data-[state=active]:bg-[#00843D] data-[state=active]:text-white rounded-lg">
                  <BookOpen className="w-4 h-4 mr-2" /> Whiteboard
                </TabsTrigger>
                <TabsTrigger value="resources" className="data-[state=active]:bg-[#00843D] data-[state=active]:text-white rounded-lg">
                  <Upload className="w-4 h-4 mr-2" /> Resources
                </TabsTrigger>
                <TabsTrigger value="notes" className="data-[state=active]:bg-[#00843D] data-[state=active]:text-white rounded-lg">
                  <FileText className="w-4 h-4 mr-2" /> Notes
                </TabsTrigger>
              </TabsList>

              <TabsContent value="video" className="flex-1 mt-0 h-full min-h-[500px]">
                <VideoMeeting
                  roomName={`Batch_${id}`}
                  userName={profile?.name || 'User'}
                  role={profile?.role || 'student'}
                />
              </TabsContent>

              <TabsContent value="lesson" className="flex-1 mt-0 h-full">
                <Card className="h-full p-4 bg-white shadow-md border-0">
                  <LessonCanvas />
                </Card>
              </TabsContent>

              <TabsContent value="resources" className="mt-0">
                <Card className="p-6 bg-white/40 backdrop-blur-xl border border-white/20 rounded-2xl shadow-md">
                  <div className="flex justify-between mb-4">
                    <h3 className="text-lg font-semibold text-[#333]">Class Files</h3>
                    {isTeacherOrAdmin && (
                      <div className="relative">
                        <input
                          type="file"
                          className="absolute inset-0 opacity-0 cursor-pointer"
                          onChange={(e) => e.target.files?.[0] && uploadResource(e.target.files[0])}
                        />
                        <Button className="bg-[#00843D] text-white"><Upload className="w-4 h-4 mr-2" /> Upload New</Button>
                      </div>
                    )}
                  </div>
                  <div className="space-y-3">
                    {resources.length === 0 ? (
                      <div className="text-center py-8 text-gray-500">
                        <FileText className="w-12 h-12 mx-auto mb-2 opacity-50" />
                        <p>No resources uploaded yet</p>
                      </div>
                    ) : (
                      resources.map(res => (
                        <div key={res.id} className="flex items-center justify-between p-4 bg-white/50 rounded-lg border border-white/20">
                          <div className="flex items-center gap-3">
                            <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center text-blue-700">
                              <FileText className="w-5 h-5" />
                            </div>
                            <div>
                              <p className="font-medium text-[#333]">{res.name}</p>
                              <p className="text-xs text-gray-500">{res.type} • {res.size}</p>
                            </div>
                          </div>
                          <a href={res.url} target="_blank" rel="noreferrer">
                            <Button variant="ghost" size="sm"><Download className="w-4 h-4" /></Button>
                          </a>
                        </div>
                      ))
                    )}
                  </div>
                </Card>
              </TabsContent>

              <TabsContent value="notes" className="mt-0 h-full">
                <Card className="h-full p-6 bg-white/40 backdrop-blur-xl border border-white/20 rounded-2xl shadow-md flex flex-col">
                  <h3 className="text-lg text-[#333] mb-4">Personal Notes</h3>
                  <Textarea
                    placeholder="Type your notes here (auto-saving...)"
                    className="flex-1 bg-white/60 border-white/20 resize-none"
                  />
                </Card>
              </TabsContent>
            </Tabs>
          </div>
        </div>

        {/* Toggle Button */}
        <Button
          onClick={() => setSidebarOpen(!sidebarOpen)}
          className="absolute top-1/2 -translate-y-1/2 z-20 bg-[#00843D] hover:bg-[#00662F] text-white shadow-lg rounded-l-none h-16 w-8 p-0 transition-all duration-300"
          style={{ right: sidebarOpen ? '33.333333%' : '0' }}
        >
          {sidebarOpen ? <ChevronRight className="w-5 h-5" /> : <ChevronLeft className="w-5 h-5" />}
        </Button>

        {/* Right Panel (Sidebar) */}
        <AnimatePresence>
          {sidebarOpen && (
            <motion.div
              initial={{ x: '100%', opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: '100%', opacity: 0 }}
              transition={{ duration: 0.3, ease: 'easeInOut' }}
              className="w-1/3 flex flex-col p-4 overflow-y-auto border-l border-white/10 bg-white/30"
            >
              {/* Attendance Summary */}
              <Card className="p-4 bg-white/40 backdrop-blur-xl border border-white/20 rounded-2xl shadow-lg mb-4">
                <h3 className="text-lg text-[#333] font-semibold mb-3">Attendance Summary</h3>
                <div className="grid grid-cols-3 gap-2">
                  <div className="text-center p-2 bg-green-50 rounded-lg border border-green-200">
                    <div className="text-2xl font-bold text-green-600">{presentCount}</div>
                    <div className="text-xs text-green-700">Present</div>
                  </div>
                  <div className="text-center p-2 bg-orange-50 rounded-lg border border-orange-200">
                    <div className="text-2xl font-bold text-orange-600">{lateCount}</div>
                    <div className="text-xs text-orange-700">Late</div>
                  </div>
                  <div className="text-center p-2 bg-red-50 rounded-lg border border-red-200">
                    <div className="text-2xl font-bold text-red-600">{absentCount}</div>
                    <div className="text-xs text-red-700">Absent</div>
                  </div>
                </div>
                {sessionStartTime && (
                  <div className="mt-3 text-xs text-gray-600 text-center bg-blue-50 py-2 rounded-lg">
                    📅 Class started at {sessionStartTime.toLocaleTimeString()}
                  </div>
                )}
              </Card>

              {/* Student List */}
              <Card className="flex-1 p-4 bg-white/40 backdrop-blur-xl border border-white/20 rounded-2xl shadow-lg">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-lg text-[#333] font-semibold">Students</h3>
                  <Badge className="bg-[#00843D] text-white">
                    {students.length} Total
                  </Badge>
                </div>
                <div className="space-y-2 max-h-[calc(100vh-400px)] overflow-y-auto pr-2">
                  {students.length === 0 ? (
                    <div className="text-center py-8 text-gray-500">
                      <p>No students enrolled</p>
                    </div>
                  ) : (
                    students.map(student => {
                      const statusDisplay = getStatusDisplay(student.status);
                      return (
                        <div
                          key={student.id}
                          className={`flex items-center gap-3 p-3 rounded-lg transition-all border ${statusDisplay.bg} ${statusDisplay.border} ${student.handRaised ? 'ring-2 ring-yellow-400 shadow-lg' : ''}`}
                        >
                          <Avatar className="w-10 h-10 border-2 border-white">
                            <AvatarImage src={student.avatar_url || undefined} />
                            <AvatarFallback className="bg-[#00843D] text-white text-sm font-medium">
                              {student.initials}
                            </AvatarFallback>
                          </Avatar>
                          <div className="flex-1 min-w-0">
                            <div className="flex items-center gap-2">
                              <span className="text-sm font-medium text-[#333] truncate">
                                {student.name}
                              </span>
                              {student.handRaised && (
                                <Hand className="w-4 h-4 text-yellow-600 animate-bounce flex-shrink-0" />
                              )}
                            </div>
                            <div className={`flex items-center gap-1 text-xs ${statusDisplay.color}`}>
                              {statusDisplay.icon}
                              <span>{statusDisplay.label}</span>
                              {student.checkInTime && (
                                <span className="text-gray-500 ml-1">
                                  • {new Date(student.checkInTime).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                                </span>
                              )}
                            </div>
                          </div>
                        </div>
                      );
                    })
                  )}
                </div>

                {/* Mark Attendance Button - Only for Students */}
                {!isTeacherOrAdmin && currentStudent && (
                  <Button
                    onClick={toggleHandRaise}
                    variant="outline"
                    className={`w-full mt-4 font-semibold ${currentStudent.handRaised
                      ? 'border-yellow-500 bg-yellow-50 text-yellow-700 hover:bg-yellow-100'
                      : currentStudent.status === 'absent'
                        ? 'border-[#00843D] bg-[#00843D] text-white hover:bg-[#00662F]'
                        : 'border-gray-300 bg-gray-100 text-gray-500 cursor-not-allowed'
                      }`}
                    disabled={currentStudent.status !== 'absent' && !currentStudent.handRaised}
                  >
                    <Hand className="w-4 h-4 mr-2" />
                    {currentStudent.handRaised
                      ? 'Lower Hand'
                      : currentStudent.status === 'absent'
                        ? 'Mark Attendance (Raise Hand)'
                        : `Already Marked: ${currentStudent.status.toUpperCase()}`
                    }
                  </Button>
                )}
              </Card>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}