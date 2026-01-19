import { useState, useEffect } from "react";
import {
  Calendar,
  Clock,
  MapPin,
  Users,
  ChevronLeft,
  ChevronRight,
  Plus,
  Filter,
  Download,
  Edit2,
  Trash2
} from "lucide-react";
import { useAuth } from "../../contexts/AuthContext";
import {
  useSchedule,
  type ScheduleDetailed,
  type ScheduleFilters,
  type ScheduleStats,
  type ScheduleFormData
} from "../../hooks/useSchedule";
import { ScheduleFormDialog } from "./components/ScheduleFormDialog";

export default function Schedule() {
  const { user, profile } = useAuth();
  const {
    schedules,
    loading,
    error,
    fetchTodaySchedules,
    fetchWeekSchedules,
    fetchScheduleStats,
    createSchedule,
    updateSchedule,
    deleteSchedule,
    fetchBatches,
    fetchCourses,
    fetchTeachers,
  } = useSchedule();

  const [filteredSchedules, setFilteredSchedules] = useState<ScheduleDetailed[]>([]);
  const [batches, setBatches] = useState<any[]>([]);
  const [courses, setCourses] = useState<any[]>([]);
  const [teachers, setTeachers] = useState<any[]>([]);

  const [selectedTab, setSelectedTab] = useState<'today' | 'week' | 'month'>('today');
  const [currentDate, setCurrentDate] = useState(new Date());
  const [showFilters, setShowFilters] = useState(false);
  const [showForm, setShowForm] = useState(false);
  const [editingSchedule, setEditingSchedule] = useState<ScheduleDetailed | null>(null);

  // Filters
  const [selectedBatch, setSelectedBatch] = useState<string>('');
  const [selectedCourse, setSelectedCourse] = useState<string>('');
  const [selectedType, setSelectedType] = useState<string>('');

  // Stats
  const [stats, setStats] = useState<ScheduleStats>({
    total_classes: 0,
    active_now: 0,
    upcoming: 0,
    completed: 0,
    total_students: 0,
  });

  // Load all necessary data
  useEffect(() => {
    if (user) {
      loadAllData();
    }
  }, [user, selectedTab, currentDate]);

  const loadAllData = async () => {
    try {
      let schedulesData;

      if (selectedTab === 'today') {
        schedulesData = await fetchTodaySchedules();
      } else if (selectedTab === 'week') {
        schedulesData = await fetchWeekSchedules();
      } else {
        schedulesData = await fetchWeekSchedules();
      }

      const [batchesData, coursesData, teachersData, statsData] = await Promise.all([
        fetchBatches(),
        fetchCourses(),
        fetchTeachers(),
        fetchScheduleStats(),
      ]);

      setBatches(batchesData);
      setCourses(coursesData);
      setTeachers(teachersData);
      setStats(statsData);
    } catch (err: any) {
      console.error('Error loading data:', err);
    }
  };

  // Apply filters
  useEffect(() => {
    let filtered = [...schedules];

    if (selectedBatch) {
      filtered = filtered.filter(s => s.batch_id === selectedBatch);
    }

    if (selectedCourse) {
      filtered = filtered.filter(s => s.course_id === selectedCourse);
    }

    if (selectedType) {
      filtered = filtered.filter(s => s.schedule_type === selectedType);
    }

    setFilteredSchedules(filtered);
  }, [selectedBatch, selectedCourse, selectedType, schedules]);

  const clearFilters = () => {
    setSelectedBatch('');
    setSelectedCourse('');
    setSelectedType('');
  };

  const handleCreateSchedule = () => {
    setEditingSchedule(null);
    setShowForm(true);
  };

  const handleEditSchedule = (schedule: ScheduleDetailed) => {
    setEditingSchedule(schedule);
    setShowForm(true);
  };

  const handleSubmitForm = async (data: ScheduleFormData) => {
    try {
      if (editingSchedule) {
        await updateSchedule(editingSchedule.id, data);
      } else {
        await createSchedule(data);
      }
      await loadAllData();
      setShowForm(false);
    } catch (err: any) {
      console.error('Error saving schedule:', err);
      throw err;
    }
  };

  const handleDeleteSchedule = async (id: string) => {
    if (!confirm('Are you sure you want to delete this schedule?')) return;

    try {
      await deleteSchedule(id);
      await loadAllData();
    } catch (err: any) {
      console.error('Error deleting schedule:', err);
    }
  };

  // Navigation functions
  const handlePrevious = () => {
    const newDate = new Date(currentDate);
    if (selectedTab === 'today') {
      newDate.setDate(newDate.getDate() - 1);
    } else if (selectedTab === 'week') {
      newDate.setDate(newDate.getDate() - 7);
    } else if (selectedTab === 'month') {
      newDate.setMonth(newDate.getMonth() - 1);
    }
    setCurrentDate(newDate);
  };

  const handleNext = () => {
    const newDate = new Date(currentDate);
    if (selectedTab === 'today') {
      newDate.setDate(newDate.getDate() + 1);
    } else if (selectedTab === 'week') {
      newDate.setDate(newDate.getDate() + 7);
    } else if (selectedTab === 'month') {
      newDate.setMonth(newDate.getMonth() + 1);
    }
    setCurrentDate(newDate);
  };

  const getDateRangeText = () => {
    if (selectedTab === 'today') {
      return currentDate.toLocaleDateString('en-US', {
        weekday: 'long',
        year: 'numeric',
        month: 'long',
        day: 'numeric'
      });
    } else if (selectedTab === 'week') {
      const startOfWeek = new Date(currentDate);
      startOfWeek.setDate(currentDate.getDate() - currentDate.getDay());
      const endOfWeek = new Date(startOfWeek);
      endOfWeek.setDate(startOfWeek.getDate() + 6);

      return `${startOfWeek.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })} - ${endOfWeek.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}`;
    } else {
      return currentDate.toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'long'
      });
    }
  };

  // Get week dates
  const getWeekDates = () => {
    const startOfWeek = new Date(currentDate);
    startOfWeek.setDate(currentDate.getDate() - currentDate.getDay());

    const weekDates = [];
    for (let i = 0; i < 7; i++) {
      const date = new Date(startOfWeek);
      date.setDate(startOfWeek.getDate() + i);
      weekDates.push(date);
    }
    return weekDates;
  };

  // Get month calendar grid
  const getMonthCalendar = () => {
    const year = currentDate.getFullYear();
    const month = currentDate.getMonth();
    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);
    const daysInMonth = lastDay.getDate();
    const startingDayOfWeek = firstDay.getDay();

    const calendar: (Date | null)[] = [];

    // Add empty slots for days before month starts
    for (let i = 0; i < startingDayOfWeek; i++) {
      calendar.push(null);
    }

    // Add all days in month
    for (let day = 1; day <= daysInMonth; day++) {
      calendar.push(new Date(year, month, day));
    }

    return calendar;
  };

  // Get schedules for a specific date
  const getSchedulesForDate = (date: Date | null) => {
    if (!date) return [];

    const dateString = date.toISOString().split('T')[0];
    return filteredSchedules.filter(schedule => {
      const scheduleDate = schedule.schedule_date || new Date().toISOString().split('T')[0];
      return scheduleDate === dateString;
    });
  };

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'exam': return 'bg-red-100 text-red-700';
      case 'workshop': return 'bg-[#004F24] text-white';
      case 'seminar': return 'bg-[#C2922E]/20 text-[#C2922E]';
      case 'event': return 'bg-[#00843D]/10 text-[#00843D]';
      default: return 'bg-[#00843D] text-white';
    }
  };

  const getTypeBarColor = (type: string) => {
    switch (type) {
      case 'exam': return 'bg-red-500';
      case 'workshop': return 'bg-[#004F24]';
      case 'seminar': return 'bg-[#C2922E]';
      case 'event': return 'bg-[#00843D]';
      default: return 'bg-[#00843D]';
    }
  };

  const renderScheduleCard = (item: ScheduleDetailed, compact: boolean = false) => (
    <div
      key={item.id}
      className={`${compact ? 'p-2' : 'p-6'} bg-white/40 backdrop-blur-xl border border-white/20 shadow-xl rounded-xl hover:shadow-2xl transition-all group`}
    >
      <div className={`flex ${compact ? 'flex-col' : 'items-start'} gap-2`}>
        {!compact && (
          <div className="text-center min-w-[80px]">
            <div className="text-2xl font-bold text-[#00843D]">{item.start_time.substring(0, 5)}</div>
            <div className="text-sm text-[#666666]">{parseInt(item.start_time.substring(0, 2)) >= 12 ? 'PM' : 'AM'}</div>
          </div>
        )}
        {!compact && <div className={`w-1 h-full rounded-full ${getTypeBarColor(item.schedule_type)}`} />}
        <div className="flex-1">
          <div className="flex items-start justify-between mb-2">
            <div>
              <h3 className={`${compact ? 'text-sm' : 'text-lg'} font-semibold text-[#333333] mb-1 line-clamp-1`}>
                {compact && <span className="text-xs text-[#00843D] font-bold mr-1">{item.start_time.substring(0, 5)}</span>}
                {item.title}
              </h3>
              {!compact && <p className="text-sm text-[#666666]">{item.teacher_name}</p>}
            </div>
            <div className="flex items-center gap-1">
              <span className={`px-2 py-1 rounded-full text-xs font-medium ${getTypeColor(item.schedule_type)}`}>
                {item.schedule_type}
              </span>
              {!compact && (
                <>
                  <button
                    onClick={() => handleEditSchedule(item)}
                    className="p-2 opacity-0 group-hover:opacity-100 hover:bg-white/50 rounded-lg transition-all"
                  >
                    <Edit2 className="w-4 h-4 text-[#00843D]" />
                  </button>
                  <button
                    onClick={() => handleDeleteSchedule(item.id)}
                    className="p-2 opacity-0 group-hover:opacity-100 hover:bg-white/50 rounded-lg transition-all"
                  >
                    <Trash2 className="w-4 h-4 text-red-500" />
                  </button>
                </>
              )}
            </div>
          </div>
          {!compact && (
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm text-[#666666]">
              <div className="flex items-center gap-2">
                <Users className="w-4 h-4 text-[#204B62]" />
                <div>
                  <p className="text-xs">Batch</p>
                  <p className="text-[#333333] font-semibold">{item.batch_name}</p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <Users className="w-4 h-4 text-[#204B62]" />
                <div>
                  <p className="text-xs">Students</p>
                  <p className="text-[#333333] font-semibold">{item.total_students}</p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-[#204B62]" />
                <div>
                  <p className="text-xs">Location</p>
                  <p className="text-[#333333] font-semibold">{item.room}</p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <Clock className="w-4 h-4 text-[#204B62]" />
                <div>
                  <p className="text-xs">Duration</p>
                  <p className="text-[#333333] font-semibold">{item.duration_minutes || 0} min</p>
                </div>
              </div>
            </div>
          )}
          {compact && (
            <p className="text-xs text-[#666666] mt-1 line-clamp-1">
              {item.batch_name} • {item.room}
            </p>
          )}
        </div>
      </div>
    </div>
  );

  if (loading) {
    return (
      <div className="p-6 min-h-screen bg-transparent flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-[#00843D] border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-[#666666]">Loading schedules...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="p-6 space-y-6 bg-transparent min-h-screen">
      {/* Header */}
      <div className="flex items-center justify-between flex-wrap gap-4">
        <div>
          <h1 className="text-3xl font-bold text-[#333333] mb-2">Schedule & Timetable</h1>
          <p className="text-[#666666]">View and manage class schedules</p>
        </div>
        <div className="flex items-center gap-3">
          <button
            onClick={() => setShowFilters(!showFilters)}
            className="flex items-center gap-2 px-4 py-2 border border-white/30 bg-white/40 backdrop-blur-md hover:bg-white/60 rounded-xl shadow-lg transition-all"
          >
            <Filter className="w-4 h-4" />
            Filters
          </button>
          <button className="flex items-center gap-2 px-4 py-2 border border-white/30 bg-white/40 backdrop-blur-md hover:bg-white/60 rounded-xl shadow-lg transition-all">
            <Download className="w-4 h-4" />
            Export
          </button>
          {profile?.role !== 'student' &&
            <button
              onClick={handleCreateSchedule}
              className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-[#00843D] to-[#00662F] hover:from-[#00662F] hover:to-[#00843D] text-white rounded-xl shadow-lg hover:shadow-xl transition-all"
            >
              <Plus className="w-4 h-4" />
              Add Schedule
            </button>}
        </div>
      </div>

      {/* Error Message */}
      {error && (
        <div className="p-4 bg-red-50 border border-red-200 rounded-xl text-red-700">
          {error}
        </div>
      )}

      {/* View Tabs */}
      <div className="flex items-center gap-2 p-2 bg-white/40 backdrop-blur-xl border border-white/20 shadow-xl rounded-2xl">
        <button
          onClick={() => setSelectedTab('today')}
          className={`flex-1 px-6 py-3 rounded-xl font-medium transition-all ${selectedTab === 'today'
            ? 'bg-gradient-to-r from-[#00843D] to-[#00662F] hover:from-[#00662F] hover:to-[#00843D] text-white shadow-lg'
            : 'text-[#666666] hover:bg-white/30'
            }`}
        >
          Today
        </button>
        <button
          onClick={() => setSelectedTab('week')}
          className={`flex-1 px-6 py-3 rounded-xl font-medium transition-all ${selectedTab === 'week'
            ? 'bg-gradient-to-r from-[#870A5A] to-[#a30d6f] text-white shadow-lg'
            : 'text-[#666666] hover:bg-white/30'
            }`}
        >
          Week
        </button>
        <button
          onClick={() => setSelectedTab('month')}
          className={`flex-1 px-6 py-3 rounded-xl font-medium transition-all ${selectedTab === 'month'
            ? 'bg-gradient-to-r from-[#870A5A] to-[#a30d6f] text-white shadow-lg'
            : 'text-[#666666] hover:bg-white/30'
            }`}
        >
          Month
        </button>
      </div>

      {/* Filters Panel */}
      {showFilters && (
        <div className="p-4 bg-white/40 backdrop-blur-xl border border-white/20 shadow-xl rounded-2xl">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-semibold text-[#333333]">Filters</h3>
            <button
              onClick={clearFilters}
              className="text-sm text-[#00843D] hover:underline"
            >
              Clear All
            </button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label className="block text-sm font-medium text-[#666666] mb-2">Batch</label>
              <select
                value={selectedBatch}
                onChange={(e) => setSelectedBatch(e.target.value)}
                className="w-full px-4 py-2 rounded-xl border border-gray-200 focus:border-[#870A5A] outline-none bg-white"
              >
                <option value="">All Batches</option>
                {batches.map(batch => (
                  <option key={batch.id} value={batch.id}>{batch.name}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-[#666666] mb-2">Course</label>
              <select
                value={selectedCourse}
                onChange={(e) => setSelectedCourse(e.target.value)}
                className="w-full px-4 py-2 rounded-xl border border-gray-200 focus:border-[#870A5A] outline-none bg-white"
              >
                <option value="">All Courses</option>
                {courses.map(course => (
                  <option key={course.id} value={course.id}>{course.title}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-[#666666] mb-2">Type</label>
              <select
                value={selectedType}
                onChange={(e) => setSelectedType(e.target.value)}
                className="w-full px-4 py-2 rounded-xl border border-gray-200 focus:border-[#870A5A] outline-none bg-white"
              >
                <option value="">All Types</option>
                <option value="class">Class</option>
                <option value="exam">Exam</option>
                <option value="workshop">Workshop</option>
                <option value="seminar">Seminar</option>
              </select>
            </div>
          </div>
        </div>
      )}

      {/* Date Navigation */}
      <div className="p-4 bg-white/40 backdrop-blur-xl border border-white/20 shadow-xl rounded-2xl">
        <div className="flex items-center justify-between">
          <button
            onClick={handlePrevious}
            className="p-2 hover:bg-white/30 rounded-lg transition-all"
          >
            <ChevronLeft className="w-5 h-5 text-[#441154]" />
          </button>
          <div className="text-center">
            <h2 className="text-xl font-semibold text-[#333333]">
              {getDateRangeText()}
            </h2>
            <p className="text-sm text-[#666666] capitalize">{selectedTab} View</p>
          </div>
          <button
            onClick={handleNext}
            className="p-2 hover:bg-white/30 rounded-lg transition-all"
          >
            <ChevronRight className="w-5 h-5 text-[#441154]" />
          </button>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="p-4 bg-white/40 backdrop-blur-xl border border-white/20 shadow-xl rounded-2xl">
          <p className="text-sm text-[#666666]">Total Classes</p>
          <p className="text-2xl text-[#333333] mt-1 font-semibold">{stats.total_classes}</p>
        </div>
        <div className="p-4 bg-white/40 backdrop-blur-xl border border-white/20 shadow-xl rounded-2xl">
          <p className="text-sm text-[#666666]">Active Now</p>
          <p className="text-2xl text-[#333333] mt-1 font-semibold">{stats.active_now}</p>
        </div>
        <div className="p-4 bg-white/40 backdrop-blur-xl border border-white/20 shadow-xl rounded-2xl">
          <p className="text-sm text-[#666666]">Upcoming</p>
          <p className="text-2xl text-[#333333] mt-1 font-semibold">{stats.upcoming}</p>
        </div>
        <div className="p-4 bg-white/40 backdrop-blur-xl border border-white/20 shadow-xl rounded-2xl">
          <p className="text-sm text-[#666666]">Total Students</p>
          <p className="text-2xl text-[#333333] mt-1 font-semibold">{stats.total_students}</p>
        </div>
      </div>

      {/* TODAY VIEW */}
      {selectedTab === 'today' && (
        <div className="space-y-4">
          {filteredSchedules.length === 0 ? (
            <div className="p-8 bg-white/40 backdrop-blur-xl border border-white/20 shadow-xl rounded-2xl text-center">
              <Calendar className="w-16 h-16 text-[#666666] mx-auto mb-4 opacity-50" />
              <p className="text-[#666666]">No schedules found for today.</p>
            </div>
          ) : (
            filteredSchedules.map(item => renderScheduleCard(item, false))
          )}
        </div>
      )}

      {/* WEEK VIEW */}
      {selectedTab === 'week' && (
        <div className="bg-white/40 backdrop-blur-xl border border-white/20 shadow-xl rounded-2xl overflow-hidden">
          {/* Week Header */}
          <div className="grid grid-cols-7 gap-px bg-white/30">
            {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(day => (
              <div key={day} className="bg-gradient-to-r from-[#870A5A] to-[#a30d6f] text-white p-4 text-center font-semibold">
                {day}
              </div>
            ))}
          </div>

          {/* Week Grid */}
          <div className="grid grid-cols-7 gap-px bg-white/30 min-h-[500px]">
            {getWeekDates().map((date, index) => {
              const daySchedules = getSchedulesForDate(date);
              const isToday = date.toDateString() === new Date().toDateString();

              return (
                <div
                  key={index}
                  className={`bg-white/60 p-3 min-h-[150px] ${isToday ? 'ring-2 ring-[#870A5A]' : ''}`}
                >
                  <div className={`text-center mb-3 ${isToday ? 'bg-[#870A5A] text-white rounded-full w-8 h-8 flex items-center justify-center mx-auto font-bold' : 'text-[#666666]'}`}>
                    {date.getDate()}
                  </div>
                  <div className="space-y-2">
                    {daySchedules.length === 0 ? (
                      <p className="text-xs text-[#999999] text-center mt-4">No classes</p>
                    ) : (
                      daySchedules.slice(0, 3).map(schedule => renderScheduleCard(schedule, true))
                    )}
                    {daySchedules.length > 3 && (
                      <p className="text-xs text-[#870A5A] text-center font-medium">
                        +{daySchedules.length - 3} more
                      </p>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* MONTH VIEW */}
      {selectedTab === 'month' && (
        <div className="bg-white/40 backdrop-blur-xl border border-white/20 shadow-xl rounded-2xl overflow-hidden">
          {/* Month Header */}
          <div className="grid grid-cols-7 gap-px bg-white/30">
            {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(day => (
              <div key={day} className="bg-gradient-to-r from-[#870A5A] to-[#a30d6f] text-white p-4 text-center font-semibold">
                {day}
              </div>
            ))}
          </div>

          {/* Month Grid */}
          <div className="grid grid-cols-7 gap-px bg-white/30">
            {getMonthCalendar().map((date, index) => {
              const daySchedules = date ? getSchedulesForDate(date) : [];
              const isToday = date && date.toDateString() === new Date().toDateString();
              const isCurrentMonth = date && date.getMonth() === currentDate.getMonth();

              return (
                <div
                  key={index}
                  className={`bg-white/60 p-2 min-h-[120px] ${!isCurrentMonth ? 'opacity-40' : ''} ${isToday ? 'ring-2 ring-[#870A5A]' : ''}`}
                >
                  {date && (
                    <>
                      <div className={`text-sm mb-2 ${isToday ? 'bg-[#870A5A] text-white rounded-full w-7 h-7 flex items-center justify-center font-bold' : 'text-[#666666]'}`}>
                        {date.getDate()}
                      </div>
                      <div className="space-y-1">
                        {daySchedules.slice(0, 2).map(schedule => (
                          <div
                            key={schedule.id}
                            className={`text-xs p-1 rounded ${getTypeColor(schedule.schedule_type)} truncate cursor-pointer`}
                            onClick={() => handleEditSchedule(schedule)}
                            title={`${schedule.start_time.substring(0, 5)} - ${schedule.title}`}
                          >
                            {schedule.start_time.substring(0, 5)} {schedule.title}
                          </div>
                        ))}
                        {daySchedules.length > 2 && (
                          <p className="text-xs text-[#870A5A] font-medium">
                            +{daySchedules.length - 2}
                          </p>
                        )}
                      </div>
                    </>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Form Dialog */}
      <ScheduleFormDialog
        open={showForm}
        onClose={() => setShowForm(false)}
        onSubmit={handleSubmitForm}
        schedule={editingSchedule || undefined}
        batches={batches}
        courses={courses}
        teachers={teachers}
      />
    </div>
  );
}
