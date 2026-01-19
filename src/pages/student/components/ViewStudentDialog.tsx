// components/ViewStudentDialog.tsx

import { useState } from "react";
import {
  User,
  Mail,
  Phone,
  Calendar,
  MapPin,
  BookOpen,
  TrendingUp,
  Award,
  AlertCircle,
  Edit,
  Trash2,
} from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "../../../components/ui/dialog";
import { Button } from "../../../components/ui/button";
import { Badge } from "../../../components/ui/badge";
import { Avatar, AvatarFallback } from "../../../components/ui/avatar";
import { Card } from "../../../components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../../../components/ui/tabs";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "../../../components/ui/alert-dialog";
import type { Student, StudentCourseWithDetails } from "../../../types/student";

interface ViewStudentDialogProps {
  open: boolean;
  onClose: () => void;
  student: Student | null;
  studentCourses: StudentCourseWithDetails[];
  onEdit: (student: Student) => void;
  onDelete: (id: string) => void;
  canEdit?: boolean;
  canDelete?: boolean;
}

export function ViewStudentDialog({
  open,
  onClose,
  student,
  studentCourses,
  onEdit,
  onDelete,
  canEdit = true,
  canDelete = true,
}: ViewStudentDialogProps) {
  const [showDeleteDialog, setShowDeleteDialog] = useState(false);
  const [deleting, setDeleting] = useState(false);

  if (!student) return null;

  const handleDelete = async () => {
    setDeleting(true);
    try {
      await onDelete(student.id);
      setShowDeleteDialog(false);
      onClose();
    } catch (error) {
      console.error("Delete error:", error);
    } finally {
      setDeleting(false);
    }
  };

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

  const getCourseStatusColor = (status: string) => {
    switch (status) {
      case "enrolled":
        return "bg-blue-100 text-blue-700";
      case "completed":
        return "bg-green-100 text-green-700";
      case "dropped":
        return "bg-red-100 text-red-700";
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

  const totalCourses = studentCourses.length;
  const avgCompletion = totalCourses > 0
    ? Math.round(
      studentCourses.reduce((sum, sc) => sum + (sc.completion_rate || 0), 0) /
      totalCourses
    )
    : 0;

  return (
    <>
      <Dialog open={open} onOpenChange={onClose}>
        <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto bg-[var(--color-pure-white)] rounded-2xl shadow-2xl">
          <DialogHeader>
            <div className="flex items-start justify-between">
              <div className="flex items-center gap-4">
                <Avatar className="w-16 h-16 bg-gradient-to-br from-[#00843D] to-[#00662F] shadow-lg">
                  <AvatarFallback className="text-white text-xl">
                    {getInitials(student.name)}
                  </AvatarFallback>
                </Avatar>
                <div>
                  <DialogTitle className="text-2xl font-bold text-[#333333]">
                    {student.name}
                  </DialogTitle>
                  <DialogDescription className="text-[#666666] flex items-center gap-2 mt-1">
                    <Mail className="w-4 h-4" />
                    {student.email}
                  </DialogDescription>
                </div>
              </div>
              <Badge className={getStatusColor(student.status)}>
                {student.status}
              </Badge>
            </div>
          </DialogHeader>

          <Tabs defaultValue="details" className="mt-6">
            <TabsList className="grid w-full grid-cols-3 bg-white/40 backdrop-blur-md rounded-xl">
              <TabsTrigger value="details">Details</TabsTrigger>
              <TabsTrigger value="academic">Academic</TabsTrigger>
              <TabsTrigger value="emergency">Emergency</TabsTrigger>
            </TabsList>

            {/* Details Tab */}
            <TabsContent value="details" className="space-y-4 mt-4">
              <Card className="p-4 bg-white/40 backdrop-blur-xl border-white/20 shadow-xl rounded-2xl">
                <h3 className="text-lg font-semibold text-[#333333] mb-4 flex items-center gap-2">
                  <User className="w-4 h-4 text-[#C2922E]" />
                  Personal Information
                </h3>
                <div className="grid grid-cols-2 gap-4">
                  {student.phone && (
                    <div className="flex items-center gap-2">
                      <Phone className="w-4 h-4 text-[#C2922E]" />
                      <div>
                        <p className="text-xs text-[#666666]">Phone</p>
                        <p className="text-sm text-[#333333] font-medium">
                          {student.phone}
                        </p>
                      </div>
                    </div>
                  )}

                  {student.date_of_birth && (
                    <div className="flex items-center gap-2">
                      <Calendar className="w-4 h-4 text-[#C2922E]" />
                      <div>
                        <p className="text-xs text-[#666666]">Date of Birth</p>
                        <p className="text-sm text-[#333333] font-medium">
                          {formatDate(student.date_of_birth)}
                        </p>
                      </div>
                    </div>
                  )}

                  {student.gender && (
                    <div className="flex items-center gap-2">
                      <User className="w-4 h-4 text-[#C2922E]" />
                      <div>
                        <p className="text-xs text-[#666666]">Gender</p>
                        <p className="text-sm text-[#333333] font-medium capitalize">
                          {student.gender}
                        </p>
                      </div>
                    </div>
                  )}

                  {student.address && (
                    <div className="flex items-start gap-2 col-span-2">
                      <MapPin className="w-4 h-4 text-[#C2922E] mt-0.5" />
                      <div>
                        <p className="text-xs text-[#666666]">Address</p>
                        <p className="text-sm text-[#333333] font-medium">
                          {student.address}
                        </p>
                      </div>
                    </div>
                  )}
                </div>
              </Card>

              <Card className="p-4 bg-white/40 backdrop-blur-xl border-white/20 shadow-xl rounded-2xl">
                <h3 className="text-lg font-semibold text-[#333333] mb-4 flex items-center gap-2">
                  <Calendar className="w-4 h-4 text-[#C2922E]" />
                  Enrollment Information
                </h3>
                <div className="grid grid-cols-2 gap-4">
                  <div className="flex items-center gap-2">
                    <Calendar className="w-4 h-4 text-[#C2922E]" />
                    <div>
                      <p className="text-xs text-[#666666]">Enrollment Date</p>
                      <p className="text-sm text-[#333333] font-medium">
                        {formatDate(student.enrollment_date)}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <BookOpen className="w-4 h-4 text-[#C2922E]" />
                    <div>
                      <p className="text-xs text-[#666666]">Batch</p>
                      <Badge className="bg-[#C2922E]/10 text-[#C2922E] mt-1">
                        {student.batch}
                      </Badge>
                    </div>
                  </div>
                </div>
              </Card>

              {student.notes && (
                <Card className="p-4 bg-white/40 backdrop-blur-xl border-white/20 shadow-xl rounded-2xl">
                  <h3 className="text-lg font-semibold text-[#333333] mb-2">
                    Notes
                  </h3>
                  <p className="text-sm text-[#666666] whitespace-pre-wrap">
                    {student.notes}
                  </p>
                </Card>
              )}
            </TabsContent>

            {/* Academic Tab */}
            <TabsContent value="academic" className="space-y-4 mt-4">
              <div className="grid grid-cols-3 gap-4">
                <Card className="p-4 bg-white/40 backdrop-blur-xl border-white/20 shadow-xl rounded-2xl">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-[#666666]">Total Courses</p>
                      <p className="text-2xl text-[#333333] font-bold mt-1">
                        {totalCourses}
                      </p>
                    </div>
                    <div className="w-10 h-10 bg-gradient-to-br from-[#00843D] to-[#00662F] rounded-lg flex items-center justify-center shadow-lg">
                      <BookOpen className="w-5 h-5 text-white" />
                    </div>
                  </div>
                </Card>

                <Card className="p-4 bg-white/40 backdrop-blur-xl border-white/20 shadow-xl rounded-2xl">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-[#666666]">Avg Completion</p>
                      <p className="text-2xl text-[#333333] font-bold mt-1">
                        {avgCompletion}%
                      </p>
                    </div>
                    <div className="w-10 h-10 bg-[#C2922E] rounded-lg flex items-center justify-center shadow-lg">
                      <Award className="w-5 h-5 text-white" />
                    </div>
                  </div>
                </Card>

                <Card className="p-4 bg-white/40 backdrop-blur-xl border-white/20 shadow-xl rounded-2xl">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-[#666666]">Completed</p>
                      <p className="text-2xl text-[#333333] font-bold mt-1">
                        {studentCourses.filter((sc) => sc.status === "completed").length}
                      </p>
                    </div>
                    <div className="w-10 h-10 bg-green-500 rounded-lg flex items-center justify-center shadow-lg">
                      <TrendingUp className="w-5 h-5 text-white" />
                    </div>
                  </div>
                </Card>
              </div>

              <Card className="p-4 bg-white/40 backdrop-blur-xl border-white/20 shadow-xl rounded-2xl">
                <h3 className="text-lg font-semibold text-[#333333] mb-4 flex items-center gap-2">
                  <BookOpen className="w-4 h-4 text-[#00843D]" />
                  Enrolled Courses
                </h3>
                {studentCourses.length > 0 ? (
                  <div className="space-y-3">
                    {studentCourses.map((sc) => (
                      <div
                        key={sc.id}
                        className="flex items-center justify-between p-4 bg-white/70 backdrop-blur rounded-xl border border-white/30 shadow-sm"
                      >
                        <div className="flex-1">
                          <h4 className="font-semibold text-[#333333] mb-1">
                            {sc.course?.title || "Untitled Course"}
                          </h4>
                          <div className="flex items-center gap-2 text-xs text-[#666666]">
                            <span>{sc.course?.category}</span>
                            <span>•</span>
                            <span className="capitalize">{sc.course?.level}</span>
                            {sc.grade && (
                              <>
                                <span>•</span>
                                <span className="font-semibold text-[#333333]">
                                  Grade: {sc.grade}
                                </span>
                              </>
                            )}
                          </div>
                        </div>
                        <div className="flex items-center gap-3">
                          <div className="text-right">
                            <div className="text-sm font-semibold text-[#333333]">
                              {sc.completion_rate ?? 0}%
                            </div>
                            <div className="text-xs text-[#666666]">Progress</div>
                          </div>
                          <Badge className={getCourseStatusColor(sc.status)}>
                            {sc.status}
                          </Badge>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-8 text-[#666666]">
                    <BookOpen className="h-12 w-12 mx-auto mb-2 opacity-30" />
                    <p className="text-sm">No courses enrolled yet</p>
                  </div>
                )}
              </Card>
            </TabsContent>

            {/* Emergency Tab */}
            <TabsContent value="emergency" className="space-y-4 mt-4">
              <Card className="p-4 bg-white/40 backdrop-blur-xl border-white/20 shadow-xl rounded-2xl">
                <h3 className="text-lg font-semibold text-[#333333] mb-4 flex items-center gap-2">
                  <AlertCircle className="w-4 h-4 text-[#7E0B0B]" />
                  Emergency Contact Information
                </h3>

                {student.emergency_contact || student.emergency_phone ? (
                  <div className="space-y-4">
                    {student.emergency_contact && (
                      <div className="flex items-center gap-2">
                        <User className="w-4 h-4 text-[#7E0B0B]" />
                        <div>
                          <p className="text-xs text-[#666666]">Contact Name</p>
                          <p className="text-sm text-[#333333] font-medium">
                            {student.emergency_contact}
                          </p>
                        </div>
                      </div>
                    )}

                    {student.emergency_phone && (
                      <div className="flex items-center gap-2">
                        <Phone className="w-4 h-4 text-[#7E0B0B]" />
                        <div>
                          <p className="text-xs text-[#666666]">Contact Phone</p>
                          <p className="text-sm text-[#333333] font-medium">
                            {student.emergency_phone}
                          </p>
                        </div>
                      </div>
                    )}
                  </div>
                ) : (
                  <div className="flex items-center gap-2 text-[#666666] py-4">
                    <AlertCircle className="w-4 h-4" />
                    <p className="text-sm">
                      No emergency contact information provided
                    </p>
                  </div>
                )}
              </Card>
            </TabsContent>
          </Tabs>

          {/* Actions */}
          <div className="flex justify-between pt-4 border-t border-white/20">
            <div className="flex gap-2">
              {canEdit && (
                <Button
                  onClick={() => {
                    onEdit(student);
                    onClose();
                  }}
                  className="bg-gradient-to-r from-[#00843D] to-[#00662F] hover:from-[#00662F] hover:to-[#00843D] text-white shadow-lg"
                >
                  <Edit className="w-4 h-4 mr-2" />
                  Edit Student
                </Button>
              )}
            </div>
            {canDelete && (
              <Button
                variant="destructive"
                onClick={() => setShowDeleteDialog(true)}
                className="shadow-lg"
              >
                <Trash2 className="w-4 h-4 mr-2" />
                Delete
              </Button>
            )}
          </div>
        </DialogContent>
      </Dialog>

      {/* Delete Confirmation Dialog */}
      <AlertDialog open={showDeleteDialog} onOpenChange={setShowDeleteDialog}>
        <AlertDialogContent className="bg-white">
          <AlertDialogHeader>
            <AlertDialogTitle className="text-[#333333]">
              Are you absolutely sure?
            </AlertDialogTitle>
            <AlertDialogDescription className="text-[#666666]">
              This will permanently delete <strong>{student?.name}</strong> and
              all associated data including courses, attendance records, and
              progress. This action cannot be undone.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel disabled={deleting} className="bg-white/60 border-white/30">
              Cancel
            </AlertDialogCancel>
            <AlertDialogAction
              onClick={handleDelete}
              disabled={deleting}
              className="bg-red-600 hover:bg-red-700 text-white"
            >
              {deleting ? "Deleting..." : "Delete Student"}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  );
}
