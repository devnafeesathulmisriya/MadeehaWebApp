// pages/Students/Students.tsx

import { useState, useEffect, useMemo } from "react";
import {
  Plus,
  Search,
  Filter,
  Mail,
  BookOpen,
  Award,
  TrendingUp,
  Users,
  Calendar,
  Phone,
  Eye,
  Edit,
  Trash2,
  Key,
} from "lucide-react";
import { Button } from "../../components/ui/button";
import { Input } from "../../components/ui/input";
import { Card } from "../../components/ui/card";
import { Badge } from "../../components/ui/badge";
import { Avatar, AvatarFallback } from "../../components/ui/avatar";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "../../components/ui/table";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../../components/ui/select";
import { motion, Variants } from "framer-motion";
import { useAuth } from "../../contexts/AuthContext";
import { useStudents } from "../../hooks/useStudents";
import { FormStudentDialog } from "./components/FormStudentDialog";
import { ViewStudentDialog } from "./components/ViewStudentDialog";
import { CredentialSuccessDialog } from "./components/CredentialSuccessDialog";
import { useToast } from "../../components/ui/toaster";
import type {
  Student,
  StudentFormData,
  StudentFilters,
  StudentStatistics,
  Course,
  StudentCourseWithDetails,
} from "../../types/student";

// Framer Motion variants for staggered table row animation
const rowVariants: Variants = {
  hidden: { opacity: 0, y: -10 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      delay: i * 0.05,
      duration: 0.4,
      ease: "easeOut" as const,
    },
  }),
};

export function Students() {
  const { toast } = useToast();
  const { profile } = useAuth();
  const {
    students,
    loading,
    error,
    totalCount,
    fetchStudents,
    fetchStudentById,
    fetchStudentCourses,
    fetchCourses,
    createStudent,
    updateStudent,
    deleteStudent,
    fetchBatches,
    createStudentCredentials,
    fetchStudentCredentials,
  } = useStudents();

  // Dialog states
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [isViewOpen, setIsViewOpen] = useState(false);
  const [formMode, setFormMode] = useState<"create" | "edit">("create");
  const [selectedStudent, setSelectedStudent] = useState<Student | null>(null);

  // Credential states
  const [isCredentialOpen, setIsCredentialOpen] = useState(false);
  const [createdCredentials, setCreatedCredentials] = useState<{ email: string; password: string } | null>(null);
  const [studentForCredentials, setStudentForCredentials] = useState<Student | StudentStatistics | null>(null);

  // Course-related states
  const [availableCourses, setAvailableCourses] = useState<Course[]>([]);
  const [studentCourses, setStudentCourses] = useState<StudentCourseWithDetails[]>([]);
  const [existingCourseIds, setExistingCourseIds] = useState<string[]>([]);

  // Filter states
  const [filters, setFilters] = useState<StudentFilters>({
    search: "",
    batch: "",
    status: undefined,
  });
  const [batches, setBatches] = useState<string[]>([]);

  // Permissions
  const canEdit = profile?.role === "admin" || profile?.role === "teacher";
  const canDelete = profile?.role === "admin";

  // Fetch data on mount
  useEffect(() => {
    fetchBatches().then(setBatches);
  }, [fetchBatches]);

  // Fetch courses when dialogs open
  useEffect(() => {
    if (isFormOpen || isViewOpen) {
      fetchCourses().then(setAvailableCourses);
    }
  }, [isFormOpen, isViewOpen, fetchCourses]);

  // Fetch student courses when viewing
  useEffect(() => {
    if (isViewOpen && selectedStudent) {
      fetchStudentCourses(selectedStudent.id).then(setStudentCourses);
    }
  }, [isViewOpen, selectedStudent, fetchStudentCourses]);

  // Fetch existing course IDs when editing
  useEffect(() => {
    if (isFormOpen && formMode === "edit" && selectedStudent) {
      fetchStudentCourses(selectedStudent.id).then((courses) => {
        setExistingCourseIds(courses.map((sc) => sc.course_id));
      });
    } else if (isFormOpen && formMode === "create") {
      setExistingCourseIds([]);
    }
  }, [isFormOpen, formMode, selectedStudent, fetchStudentCourses]);

  // Apply filters
  useEffect(() => {
    fetchStudents(filters);
  }, [filters, fetchStudents]);

  // Calculate statistics
  const statistics = useMemo(() => {
    const activeStudents = students.filter((s) => s.status === "active").length;
    const totalCompletion = students.reduce(
      (sum, s) => sum + (s.avg_completion_rate || 0),
      0
    );
    const avgCompletion = students.length > 0
      ? Math.round(totalCompletion / students.length)
      : 0;
    const totalAttendance = students.reduce(
      (sum, s) => sum + (s.attendance_rate || 0),
      0
    );
    const avgAttendance = students.length > 0
      ? Math.round(totalAttendance / students.length)
      : 0;

    return {
      activeStudents,
      avgCompletion,
      avgAttendance,
    };
  }, [students]);

  // Handlers
  const handleOpenCreateForm = () => {
    setFormMode("create");
    setSelectedStudent(null);
    setExistingCourseIds([]);
    setIsFormOpen(true);
  };

  const handleOpenEditForm = async (student: Student | StudentStatistics) => {
    setFormMode("edit");
    const fullStudent = await fetchStudentById(student.id);
    setSelectedStudent(fullStudent);
    setIsFormOpen(true);
  };

  const handleCloseForm = () => {
    setIsFormOpen(false);
    setSelectedStudent(null);
    setExistingCourseIds([]);
  };

  const handleFormSubmit = async (data: StudentFormData) => {
    try {
      if (formMode === "create") {
        const result = await createStudent(data);
        if (result) {
          console.log("✓ Student created successfully");
        }
      } else if (formMode === "edit" && selectedStudent) {
        const result = await updateStudent(selectedStudent.id, data);
        if (result) {
          console.log("✓ Student updated successfully");
        }
      }
    } catch (err) {
      console.error("Form submit error:", err);
    }
  };

  const handleViewStudent = async (student: StudentStatistics) => {
    const fullStudent = await fetchStudentById(student.id);
    setSelectedStudent(fullStudent);
    setIsViewOpen(true);
  };

  const handleCloseView = () => {
    setIsViewOpen(false);
    setSelectedStudent(null);
    setStudentCourses([]);
  };

  const handleEditFromView = (student: Student | StudentStatistics) => {
    setIsViewOpen(false);
    handleOpenEditForm(student);
  };

  const handleDelete = async (id: string) => {
    const success = await deleteStudent(id);
    if (success) {
      console.log("✓ Student deleted successfully");
    }
  };

  const handleFilterChange = (key: keyof StudentFilters, value: string) => {
    setFilters((prev) => ({
      ...prev,
      [key]: value || undefined,
    }));
  };

  const handleCreateCredentials = async (student: StudentStatistics) => {
    // Check if credentials exist first
    if (student.user_id) {
      try {
        const existingCreds = await fetchStudentCredentials(student.id);
        if (existingCreds) {
          setCreatedCredentials(existingCreds);
          setStudentForCredentials(student);
          setIsCredentialOpen(true);
          toast({
            title: "Credentials Found",
            description: "Displaying existing login credentials.",
            variant: "success",
          });
          return;
        }
      } catch {
        // Ignore error and fall through to create new if needed or show error
      }

      toast({
        title: "Credentials Exist But Hidden",
        description: "This student has login credentials but the password is not stored. Please reset if needed.",
        variant: "default",
      });
      return;
    }

    if (window.confirm(`Create login credentials for ${student.name}?`)) {
      try {
        const creds = await createStudentCredentials(student);
        if (creds) {
          setCreatedCredentials(creds);
          setStudentForCredentials(student);
          setIsCredentialOpen(true);
          toast({
            title: "Success",
            description: "Credentials created successfully.",
            variant: "success",
          });
        }
      } catch (err) {
        const errorMessage = err instanceof Error ? err.message : "Unknown error";
        toast({
          title: "Error Creating Credentials",
          description: errorMessage,
          variant: "destructive",
        });
      }
    }
  };

  // Utility functions
  const getInitials = (name: string) => {
    return name
      .split(" ")
      .map((n) => n[0])
      .join("")
      .toUpperCase()
      .slice(0, 2);
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "active":
        return "bg-green-100 text-green-700";
      case "inactive":
        return "bg-gray-100 text-gray-700";
      case "suspended":
        return "bg-red-100 text-red-700";
      case "graduated":
        return "bg-blue-100 text-blue-700";
      default:
        return "bg-gray-100 text-gray-700";
    }
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
    });
  };

  return (
    <div className="h-[calc(100vh-9rem)] p-2 flex flex-col gap-4">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="flex flex-col gap-2 md:flex-row md:items-center md:justify-between shrink-0"
      >
        <div>
          <h1 className="text-2xl font-bold text-[#333333]">
            Students Directory
          </h1>
          <p className="text-sm text-[#666666]">
            Manage student enrollments and track progress
          </p>
        </div>
        {canEdit && (
          <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
            <Button
              onClick={handleOpenCreateForm}
              size="sm"
              className="bg-gradient-to-r from-[#00843D] to-[#00662F] hover:from-[#00662F] hover:to-[#00843D] text-white shadow-lg"
            >
              <Plus className="h-4 w-4 mr-2" />
              Add Student
            </Button>
          </motion.div>
        )}
      </motion.div>

      {/* Statistics Cards */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.1 }}
        className="grid gap-3 md:grid-cols-2 lg:grid-cols-4 shrink-0"
      >
        <Card className="p-3 bg-white/40 backdrop-blur-xl border border-white/20 shadow-xl rounded-xl">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs text-[#666666]">Total Students</p>
              <p className="text-xl text-[#333333] mt-1 font-bold">
                {totalCount}
              </p>
            </div>
            <div className="w-8 h-8 bg-gradient-to-br from-[#00843D] to-[#00662F] rounded-lg flex items-center justify-center shadow-lg">
              <Users className="w-4 h-4 text-white" />
            </div>
          </div>
        </Card>

        <Card className="p-3 bg-white/40 backdrop-blur-xl border border-white/20 shadow-xl rounded-xl">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs text-[#666666]">Active Students</p>
              <p className="text-xl text-[#333333] mt-1 font-bold">
                {statistics.activeStudents}
              </p>
            </div>
            <div className="w-8 h-8 bg-green-500 rounded-lg flex items-center justify-center shadow-lg">
              <TrendingUp className="w-4 h-4 text-white" />
            </div>
          </div>
        </Card>

        <Card className="p-3 bg-white/40 backdrop-blur-xl border border-white/20 shadow-xl rounded-xl">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs text-[#666666]">Avg Completion</p>
              <p className="text-xl text-[#333333] mt-1 font-bold">
                {statistics.avgCompletion}%
              </p>
            </div>
            <div className="w-8 h-8 bg-[#C2922E] rounded-lg flex items-center justify-center shadow-lg">
              <Award className="w-4 h-4 text-white" />
            </div>
          </div>
        </Card>

        <Card className="p-3 bg-white/40 backdrop-blur-xl border border-white/20 shadow-xl rounded-xl">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs text-[#666666]">Avg Attendance</p>
              <p className="text-xl text-[#333333] mt-1 font-bold">
                {statistics.avgAttendance}%
              </p>
            </div>
            <div className="w-8 h-8 bg-gradient-to-br from-[#7E0B0B] to-[#5e0808] rounded-lg flex items-center justify-center shadow-lg">
              <BookOpen className="w-4 h-4 text-white" />
            </div>
          </div>
        </Card>
      </motion.div>

      {/* Filters */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.2 }}
        className="shrink-0"
      >
        <Card className="p-3 bg-white/40 backdrop-blur-xl border border-white/20 shadow-xl rounded-xl">
          <div className="flex flex-col gap-3 md:flex-row md:items-center">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-[#6F8E98] pointer-events-none z-10" />
              <Input
                placeholder="Search by name or email..."
                value={filters.search || ""}
                onChange={(e) => handleFilterChange("search", e.target.value)}
                className="pl-10 h-9 text-sm bg-white/60 backdrop-blur-md border-white/30 focus:border-[#C2922E] focus:bg-white/80 transition-all shadow-lg rounded-lg"
              />
            </div>

            <Select
              value={filters.batch || "all"}
              onValueChange={(value: string) =>
                handleFilterChange("batch", value === "all" ? "" : value)
              }
            >
              <SelectTrigger className="w-full h-9 text-sm md:w-[180px] bg-white/60 backdrop-blur-md border-white/30 rounded-lg shadow-lg">
                <SelectValue placeholder="All Batches" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Batches</SelectItem>
                {batches.map((batch) => (
                  <SelectItem key={batch} value={batch}>
                    {batch}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>

            <Select
              value={filters.status || "all"}
              onValueChange={(value: string) =>
                handleFilterChange("status", value === "all" ? "" : value)
              }
            >
              <SelectTrigger className="w-full h-9 text-sm md:w-[180px] bg-white/60 backdrop-blur-md border-white/30 rounded-lg shadow-lg">
                <SelectValue placeholder="All Statuses" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Statuses</SelectItem>
                <SelectItem value="active">Active</SelectItem>
                <SelectItem value="inactive">Inactive</SelectItem>
                <SelectItem value="suspended">Suspended</SelectItem>
                <SelectItem value="graduated">Graduated</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </Card>
      </motion.div>

      {/* Error Message */}
      {error && (
        <Card className="p-4 bg-red-50 border-red-200 rounded-2xl shrink-0">
          <p className="text-red-700 text-sm">{error}</p>
        </Card>
      )}

      {/* Students Table */}
      <Card className="flex-1 overflow-hidden bg-white/40 backdrop-blur-xl border border-white/20 shadow-xl rounded-xl">
        {loading ? (
          <div className="h-full flex flex-col items-center justify-center p-8 text-center">
            <div className="inline-block h-8 w-8 animate-spin rounded-full border-4 border-solid border-[#00843D] border-r-transparent"></div>
            <p className="mt-4 text-[#666666]">Loading students...</p>
          </div>
        ) : students.length === 0 ? (
          <div className="h-full flex flex-col items-center justify-center p-8 text-center">
            <Users className="h-12 w-12 mx-auto text-gray-400 mb-4" />
            <p className="text-[#666666]">
              No students found.{" "}
              {canEdit && "Click 'Add Student' to create one."}
            </p>
          </div>
        ) : (
          <div className="h-full overflow-auto">
            <Table>
              <TableHeader className="sticky top-0 z-10 bg-gray-50 shadow-sm">
                <TableRow className="hover:bg-transparent">
                  <TableHead className="text-[#333333] font-semibold">Student</TableHead>
                  <TableHead className="text-[#333333] font-semibold">Contact</TableHead>
                  <TableHead className="text-[#333333] font-semibold">Batch</TableHead>
                  <TableHead className="text-[#333333] font-semibold">Enrollment Date</TableHead>
                  <TableHead className="text-center text-[#333333] font-semibold">Courses</TableHead>
                  <TableHead className="text-center text-[#333333] font-semibold">Completion</TableHead>
                  <TableHead className="text-center text-[#333333] font-semibold">Attendance</TableHead>
                  <TableHead className="text-[#333333] font-semibold">Status</TableHead>
                  <TableHead className="text-right text-[#333333] font-semibold">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {students.map((student, index) => (
                  <motion.tr
                    key={student.id}
                    custom={index}
                    variants={rowVariants}
                    initial="hidden"
                    animate="visible"
                    className="hover:bg-[#FFFAF0]/50 transition-colors"
                  >
                    <TableCell className="py-2">
                      <div className="flex items-center gap-3">
                        <Avatar className="h-8 w-8 bg-gradient-to-br from-[#00843D] to-[#00662F] shadow-lg">
                          <AvatarFallback className="text-white text-xs font-semibold">
                            {getInitials(student.name)}
                          </AvatarFallback>
                        </Avatar>
                        <div>
                          <div className="font-semibold text-sm text-[#333333]">
                            {student.name}
                          </div>
                          <div className="text-[10px] text-[#666666] flex items-center gap-1 md:hidden">
                            {student.email}
                          </div>
                        </div>
                      </div>
                    </TableCell>
                    <TableCell className="py-2">
                      <div className="text-xs text-[#666666]">
                        {student.email}
                      </div>
                    </TableCell>
                    <TableCell className="py-2">
                      <Badge variant="secondary" className="bg-[#C2922E]/10 text-[#C2922E] text-[10px] backdrop-blur-sm shadow-sm pointer-events-none">
                        {student.batch}
                      </Badge>
                    </TableCell>
                    <TableCell className="py-2">
                      <div className="flex items-center gap-1 text-xs text-[#666666] font-medium">
                        <Calendar className="h-3 w-3" />
                        {formatDate(student.enrollment_date)}
                      </div>
                    </TableCell>
                    <TableCell className="text-center py-2">
                      <div className="flex items-center justify-center gap-1">
                        <BookOpen className="h-3 w-3 text-purple-600" />
                        <span className="font-semibold text-xs text-[#333333]">
                          {student.total_courses || 0}
                        </span>
                      </div>
                    </TableCell>
                    <TableCell className="text-center py-2">
                      <div className="flex items-center justify-center gap-2">
                        <div className="w-12 bg-white/50 rounded-full h-1.5 shadow-inner">
                          <div
                            className="bg-gradient-to-r from-[#00843D] to-[#00662F] h-1.5 rounded-full shadow-md"
                            style={{
                              width: `${student.avg_completion_rate || 0}%`,
                            }}
                          />
                        </div>
                        <span className="text-xs font-medium text-[#333333]">
                          {Math.round(student.avg_completion_rate || 0)}%
                        </span>
                      </div>
                    </TableCell>
                    <TableCell className="text-center py-2">
                      <div className="flex items-center justify-center gap-2">
                        <div className="w-12 bg-white/50 rounded-full h-1.5 shadow-inner">
                          <div
                            className={`h-1.5 rounded-full shadow-md ${(student.attendance_rate || 0) >= 90
                              ? "bg-green-500"
                              : (student.attendance_rate || 0) >= 75
                                ? "bg-yellow-500"
                                : "bg-red-500"
                              }`}
                            style={{
                              width: `${student.attendance_rate || 0}%`,
                            }}
                          />
                        </div>
                        <span
                          className={`text-xs font-semibold ${(student.attendance_rate || 0) >= 90
                            ? "text-green-600"
                            : (student.attendance_rate || 0) >= 75
                              ? "text-yellow-600"
                              : "text-red-600"
                            }`}
                        >
                          {Math.round(student.attendance_rate || 0)}%
                        </span>
                      </div>
                    </TableCell>
                    <TableCell className="py-2">
                      <Badge className={`${getStatusColor(student.status)} text-[10px] px-2 py-0.5 pointer-events-none`}>
                        {student.status}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-right py-2">
                      <div className="flex items-center justify-end gap-1">
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => handleViewStudent(student)}
                          className="h-7 w-7 p-0"
                        >
                          <Eye className="h-3.5 w-3.5" />
                        </Button>
                        {canEdit && (
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => handleOpenEditForm(student)}
                            className="h-7 w-7 p-0 text-blue-600 hover:text-blue-700 hover:bg-blue-50"
                          >
                            <Edit className="h-3.5 w-3.5" />
                          </Button>
                        )}
                        {canEdit && (
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => handleCreateCredentials(student)}
                            className={`h-7 w-7 p-0 ${student.user_id ? "text-green-600 hover:text-green-700 hover:bg-green-50" : "text-amber-600 hover:text-amber-700 hover:bg-amber-50"}`}
                            title={student.user_id ? "View Credentials" : "Create Credentials"}
                          >
                            <Key className="h-3.5 w-3.5" />
                          </Button>
                        )}
                        {canDelete && (
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => handleDelete(student.id)}
                            className="h-7 w-7 p-0 text-red-600 hover:text-red-700 hover:bg-red-50"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                          </Button>
                        )}
                      </div>
                    </TableCell>
                  </motion.tr>
                ))}
              </TableBody>
            </Table>
          </div>
        )}
      </Card>

      {/* Dialogs */}
      <FormStudentDialog
        open={isFormOpen}
        onClose={handleCloseForm}
        onSubmit={handleFormSubmit}
        student={selectedStudent}
        mode={formMode}
        availableCourses={availableCourses}
        existingCourseIds={existingCourseIds}
      />

      <ViewStudentDialog
        open={isViewOpen}
        onClose={handleCloseView}
        student={selectedStudent}
        studentCourses={studentCourses}
        onEdit={handleEditFromView}
        onDelete={handleDelete}
        canEdit={canEdit}
        canDelete={canDelete}
      />

      <CredentialSuccessDialog
        open={isCredentialOpen}
        onClose={() => setIsCredentialOpen(false)}
        credentials={createdCredentials}
        studentName={studentForCredentials?.name || ""}
      />
    </div>
  );
}
