import { useState, useEffect } from 'react';
import {
  Plus,
  Users,
  BookOpen,
  MoreVertical,
  Eye,
  Edit,
  Trash2,
  Filter,
  Search,
  Award,
  Clock,
} from 'lucide-react';
import { Button } from '../../components/ui/button';
import { Card } from '../../components/ui/card';
import { Badge } from '../../components/ui/badge';
import { Input } from '../../components/ui/input';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '../../components/ui/dropdown-menu';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '../../components/ui/select';
import { motion, Variants } from 'framer-motion';
import { useCourse } from '../../hooks/useCourse';
import { CourseFormDialog } from './components/CourseFormDialog';
import { CourseViewDialog } from './components/CourseViewDialog';
import { Course, CourseFilters } from '../../types/course';
import { supabase } from '../../lib/supabaseClient';
import { useAuth } from '@/contexts/AuthContext';

const stats = [
  { label: 'Total Courses', value: '0', icon: BookOpen, color: 'from-[#C2922E] to-[#8a6821]' },
  { label: 'Published', value: '0', icon: Award, color: 'from-[#00843D] to-[#00662F]' },
  { label: 'Total Students', value: '0', icon: Users, color: 'from-[#7E0B0B] to-[#5a0808]' },
  { label: 'Avg Duration', value: '0 wks', icon: Clock, color: 'from-[#004F24] to-[#003d1c]' },
];

export function Courses() {
  const { courses, loading, fetchCourses, createCourse, updateCourse, deleteCourse, enrollStudent } =
    useCourse();

  const [formOpen, setFormOpen] = useState(false);
  const [viewOpen, setViewOpen] = useState(false);
  const [selectedCourse, setSelectedCourse] = useState<Course | null>(null);
  const [formMode, setFormMode] = useState<'create' | 'edit'>('create');
  const [filters, setFilters] = useState<CourseFilters>({});
  const [searchTerm, setSearchTerm] = useState('');
  const [currentUserId, setCurrentUserId] = useState<string>('');
  const { profile } = useAuth();

  useEffect(() => {
    fetchCourses(filters);
  }, [filters]);

  useEffect(() => {
    // Get current user ID
    const getCurrentUser = async () => {
      const { data: { user } } = await supabase.auth.getUser();
      if (user) {
        setCurrentUserId(user.id);
      }
    };
    getCurrentUser();
  }, []);

  // Calculate stats
  const calculatedStats = [
    { ...stats[0], value: courses.length.toString() },
    {
      ...stats[1],
      value: courses.filter((c) => c.status === 'published').length.toString(),
    },
    {
      ...stats[2],
      value: courses.reduce((sum, c) => sum + c.enrolled_students, 0).toString(),
    },
    {
      ...stats[3],
      value: courses.length
        ? `${Math.round(courses.reduce((sum, c) => sum + c.duration_weeks, 0) / courses.length)} wks`
        : '0 wks',
    },
  ];

  const handleCreateClick = () => {
    setSelectedCourse(null);
    setFormMode('create');
    setFormOpen(true);
  };

  const handleEditClick = (course: Course) => {
    setSelectedCourse(course);
    setFormMode('edit');
    setFormOpen(true);
  };

  const handleViewClick = (course: Course) => {
    setSelectedCourse(course);
    setViewOpen(true);
  };

  const handleDelete = async (id: string) => {
    if (confirm('Are you sure you want to delete this course?')) {
      await deleteCourse(id);
    }
  };

  const handleFormSubmit = async (formData: any) => {
    if (formMode === 'create') {
      return await createCourse(formData);
    } else if (selectedCourse) {
      return await updateCourse(selectedCourse.id, formData);
    }
    return false;
  };

  const handleSearch = () => {
    setFilters({ ...filters, search: searchTerm });
  };

  // Wrapper function for enrollment that automatically uses current user ID
  const handleEnrollment = async (courseId: string) => {
    if (currentUserId) {
      return await enrollStudent(courseId, currentUserId);
    }
    return false;
  };

  // Animation variants
  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants: Variants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.5,
        ease: 'easeOut',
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
        ease: 'easeOut',
      },
    },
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
          {profile?.role === 'student' ? (
            <>
              <h1 className="text-3xl font-bold text-[#333333] mb-2">My Courses</h1>
              <p className="text-[#666666]">View your academy courses</p>
            </>
          ) : profile?.role === 'teacher' ? (
            <>
              <h1 className="text-3xl font-bold text-[#333333] mb-2">Courses</h1>
              <p className="text-[#666666]">Manage academy courses</p>
            </>
          ) : (
            <>
              <h1 className="text-3xl font-bold text-[#333333] mb-2">Courses Management</h1>
              <p className="text-[#666666]">Create and manage your academy courses</p>
            </>
          )}
        </div>
        <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
          {profile?.role == 'admin' && <Button
            onClick={handleCreateClick}
            className="bg-gradient-to-r from-[#00843D] to-[#00662F] hover:from-[#00662F] hover:to-[#00843D] text-white shadow-lg"
          >
            <Plus className="w-4 h-4 mr-2" />
            Create New Course
          </Button>}
        </motion.div>
      </motion.div>

      {/* Stats */}
      {profile?.role !== 'student' && <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="grid grid-cols-1 md:grid-cols-4 gap-4"
      >
        {calculatedStats.map((stat, index) => (
          <motion.div key={index} variants={statVariants} whileHover={{ y: -5 }}>
            <Card className="p-6 bg-white/40 backdrop-blur-xl border border-white/20 shadow-xl hover:shadow-2xl transition-all rounded-2xl relative overflow-hidden group">
              <div className="absolute inset-0 bg-gradient-to-br from-transparent via-white/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

              <div className="flex items-center justify-between relative z-10">
                <div>
                  <p className="text-sm text-[#666666] font-medium">{stat.label}</p>
                  <motion.p
                    initial={{ scale: 0.5, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ delay: 0.2 + index * 0.1, type: 'spring', stiffness: 200 }}
                    className="text-3xl font-bold text-[#333333] mt-2"
                  >
                    {stat.value}
                  </motion.p>
                </div>
                <div
                  className={`w-14 h-14 rounded-xl bg-gradient-to-br ${stat.color} flex items-center justify-center shadow-lg`}
                >
                  <stat.icon className="w-7 h-7 text-white" />
                </div>
              </div>

              <motion.div
                className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-white/40 to-transparent"
                initial={{ x: '-100%' }}
                whileHover={{ x: '100%' }}
                transition={{ duration: 0.8, ease: 'easeInOut' }}
              />
            </Card>
          </motion.div>
        ))}
      </motion.div>
      }

      {/* Filters */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="flex flex-col md:flex-row gap-4"
      >
        <div className="flex-1 flex gap-2">
          <Input
            placeholder="Search courses..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && handleSearch()}
            className="bg-white/40 backdrop-blur-xl border-white/20"
          />
          <Button
            onClick={handleSearch}
            variant="outline"
            className="bg-white/40 backdrop-blur-xl border-white/20"
          >
            <Search className="w-4 h-4" />
          </Button>
        </div>

        <div className="flex gap-2">
          <Select
            value={filters.category || 'all'}
            onValueChange={(value: string) =>
              setFilters({ ...filters, category: value === 'all' ? undefined : value })
            }
          >
            <SelectTrigger className="w-[180px] bg-white/40 backdrop-blur-xl border-white/20">
              <Filter className="w-4 h-4 mr-2" />
              <SelectValue placeholder="Category" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Categories</SelectItem>
              <SelectItem value="Quran">Quran</SelectItem>
              <SelectItem value="Arabic">Arabic</SelectItem>
              <SelectItem value="Islamic Studies">Islamic Studies</SelectItem>
              <SelectItem value="Fiqh">Fiqh</SelectItem>
            </SelectContent>
          </Select>

          <Select
            value={filters.level || 'all'}
            onValueChange={(value: string) =>
              setFilters({ ...filters, level: value === 'all' ? undefined : value })
            }
          >
            <SelectTrigger className="w-[180px] bg-white/40 backdrop-blur-xl border-white/20">
              <SelectValue placeholder="Level" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Levels</SelectItem>
              <SelectItem value="beginner">Beginner</SelectItem>
              <SelectItem value="intermediate">Intermediate</SelectItem>
              <SelectItem value="advanced">Advanced</SelectItem>
            </SelectContent>
          </Select>

          <Select
            value={filters.status || 'all'}
            onValueChange={(value: string) =>
              setFilters({ ...filters, status: value === 'all' ? undefined : value })
            }
          >
            <SelectTrigger className="w-[180px] bg-white/40 backdrop-blur-xl border-white/20">
              <SelectValue placeholder="Status" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Status</SelectItem>
              <SelectItem value="published">Published</SelectItem>
              <SelectItem value="draft">Draft</SelectItem>
              <SelectItem value="archived">Archived</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </motion.div>

      {/* Courses List */}
      {loading ? (
        <div className="flex items-center justify-center py-12">
          <div className="text-[#666666]">Loading courses...</div>
        </div>
      ) : courses.length === 0 ? (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-center py-12"
        >
          <BookOpen className="w-16 h-16 text-[#666666] mx-auto mb-4" />
          <h3 className="text-xl font-semibold text-[#333333] mb-2">No courses found</h3>
          <p className="text-[#666666] mb-4">
            Get started by creating your first course
          </p>
          <Button
            onClick={handleCreateClick}
            className="bg-gradient-to-r from-[#00843D] to-[#00662F] hover:from-[#00662F] hover:to-[#00843D] text-white"
          >
            <Plus className="w-4 h-4 mr-2" />
            Create Course
          </Button>
        </motion.div>
      ) : (
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {courses.map((course, index) => (
            <motion.div key={course.id} variants={itemVariants} whileHover={{ y: -10 }}>
              <Card className="p-6 bg-white/40 backdrop-blur-xl border border-white/20 shadow-xl hover:shadow-2xl transition-all rounded-2xl relative overflow-hidden group h-full flex flex-col">
                <div className="absolute inset-0 bg-gradient-to-br from-transparent via-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                {/* Course Thumbnail */}
                {course.thumbnail_url && (
                  <motion.div
                    whileHover={{ scale: 1.05 }}
                    className="relative w-full h-48 mb-4 rounded-xl overflow-hidden"
                  >
                    <img
                      src={course.thumbnail_url}
                      alt={course.title}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute top-2 right-2">
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button
                            variant="ghost"
                            size="icon"
                            className="bg-white/90 backdrop-blur-md hover:bg-white rounded-xl"
                          >
                            <MoreVertical className="w-4 h-4" />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent
                          align="end"
                          className="bg-white/90 backdrop-blur-xl border-white/20 shadow-2xl rounded-xl"
                        >
                          <DropdownMenuItem
                            onClick={() => handleViewClick(course)}
                            className="hover:bg-white/50 rounded-lg cursor-pointer"
                          >
                            <Eye className="w-4 h-4 mr-2" />
                            View Details
                          </DropdownMenuItem>
                          <DropdownMenuItem
                            onClick={() => handleEditClick(course)}
                            className="hover:bg-white/50 rounded-lg cursor-pointer"
                          >
                            <Edit className="w-4 h-4 mr-2" />
                            Edit Course
                          </DropdownMenuItem>
                          <DropdownMenuItem
                            onClick={() => handleDelete(course.id)}
                            className="text-red-600 hover:bg-red-50 rounded-lg cursor-pointer"
                          >
                            <Trash2 className="w-4 h-4 mr-2" />
                            Delete Course
                          </DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </div>
                  </motion.div>
                )}

                <div className="flex-1 flex flex-col relative z-10">
                  {/* Header */}
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex-1">
                      <h3 className="text-xl font-semibold text-[#333333] mb-2 line-clamp-2">
                        {course.title}
                      </h3>
                      <div className="flex items-center gap-2 flex-wrap">
                        <Badge
                          className={`${course.status === 'published'
                            ? 'bg-green-100 text-green-700'
                            : course.status === 'draft'
                              ? 'bg-yellow-100 text-yellow-700'
                              : 'bg-gray-100 text-gray-700'
                            } shadow-md`}
                        >
                          {course.status}
                        </Badge>
                        <Badge
                          className={`${course.level === 'beginner'
                            ? 'bg-blue-100 text-blue-700'
                            : course.level === 'intermediate'
                              ? 'bg-purple-100 text-[#7E0B0B]'
                              : 'bg-red-100 text-[#7E0B0B]'
                            } shadow-md`}
                        >
                          {course.level}
                        </Badge>
                      </div>
                    </div>
                  </div>

                  {/* Description */}
                  <p className="text-sm text-[#666666] mb-4 line-clamp-2">
                    {course.description}
                  </p>

                  {/* Course Info */}
                  <div className="grid grid-cols-2 gap-3 mb-4">
                    <div className="bg-white/30 backdrop-blur-sm rounded-lg p-3 border border-white/20">
                      <p className="text-xs text-[#666666] mb-1 font-medium">Category</p>
                      <p className="text-sm text-[#333333] font-semibold">{course.category}</p>
                    </div>
                    <div className="bg-white/30 backdrop-blur-sm rounded-lg p-3 border border-white/20">
                      <p className="text-xs text-[#666666] mb-1 font-medium">Duration</p>
                      <p className="text-sm text-[#333333] font-semibold">
                        {course.duration_weeks} weeks
                      </p>
                    </div>
                    <div className="bg-white/30 backdrop-blur-sm rounded-lg p-3 border border-white/20">
                      <p className="text-xs text-[#666666] mb-1 font-medium">Price</p>
                      <p className="text-sm text-[#00843D] font-bold">₹{course.price}</p>
                    </div>
                    <div className="bg-white/30 backdrop-blur-sm rounded-lg p-3 border border-white/20">
                      <p className="text-xs text-[#666666] mb-1 font-medium">Students</p>
                      <p className="text-sm text-[#333333] font-bold">
                        {course.enrolled_students}/{course.max_students}
                      </p>
                    </div>
                  </div>

                  {/* Instructor */}
                  <div className="mb-4">
                    <p className="text-xs text-[#666666] mb-1">Instructor</p>
                    <p className="text-sm text-[#333333] font-semibold">
                      {course.instructor_name || 'TBD'}
                    </p>
                  </div>

                  {/* Progress Bar */}
                  <div className="space-y-2 mb-4">
                    <div className="flex items-center justify-between text-xs">
                      <span className="text-[#666666]">Enrollment</span>
                      <span className="text-[#333333] font-bold">
                        {Math.round((course.enrolled_students / course.max_students) * 100)}%
                      </span>
                    </div>
                    <div className="w-full h-2 bg-white/60 backdrop-blur-sm rounded-full overflow-hidden shadow-inner">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{
                          width: `${(course.enrolled_students / course.max_students) * 100}%`,
                        }}
                        transition={{ duration: 1, delay: 0.3 + index * 0.1, ease: 'easeOut' }}
                        className="h-full bg-gradient-to-r from-[#00843D] to-[#7E0B0B] rounded-full"
                      />
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="flex gap-2 mt-auto">
                    <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} className="flex-1">
                      <Button
                        onClick={() => handleViewClick(course)}
                        variant="outline"
                        className="border-white/30 bg-white/40 backdrop-blur-md text-[#7E0B0B] hover:bg-gradient-to-r hover:from-[#7E0B0B] hover:to-[#5a0808] hover:text-white hover:border-transparent w-full shadow-lg transition-all"
                      >
                        <Eye className="w-4 h-4 mr-2" />
                        View
                      </Button>
                    </motion.div>
                    <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                      {profile?.role == 'admin' && <Button
                        onClick={() => handleEditClick(course)}
                        className="bg-gradient-to-r from-[#00843D] to-[#00662F] hover:from-[#00662F] hover:to-[#00843D] text-white shadow-lg"
                      >
                        <Edit className="w-4 h-4" />
                      </Button>}
                    </motion.div>
                  </div>
                </div>

                <motion.div
                  className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-white/40 to-transparent"
                  initial={{ x: '-100%' }}
                  whileHover={{ x: '100%' }}
                  transition={{ duration: 0.8, ease: 'easeInOut' }}
                />
              </Card>
            </motion.div>
          ))}
        </motion.div>
      )}

      {/* Dialogs */}
      <CourseFormDialog
        open={formOpen}
        onClose={() => setFormOpen(false)}
        onSubmit={handleFormSubmit}
        course={selectedCourse}
        mode={formMode}
      />

      <CourseViewDialog
        open={viewOpen}
        onClose={() => setViewOpen(false)}
        course={selectedCourse}
        onEdit={handleEditClick}
        onEnroll={handleEnrollment}
        userRole="admin"
      />
    </div>
  );
}
