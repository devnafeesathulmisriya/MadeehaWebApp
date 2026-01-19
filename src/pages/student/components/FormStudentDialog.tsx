// // components/FormStudentDialog.tsx

// import { useState, useEffect } from "react";
// import { X, BookOpen } from "lucide-react";
// import {
//   Dialog,
//   DialogContent,
//   DialogDescription,
//   DialogHeader,
//   DialogTitle,
// } from "../../../components/ui/dialog";
// import { Button } from "../../../components/ui/button";
// import { Input } from "../../../components/ui/input";
// import { Label } from "../../../components/ui/label";
// import {
//   Select,
//   SelectContent,
//   SelectItem,
//   SelectTrigger,
//   SelectValue,
// } from "../../../components/ui/select";
// import { Textarea } from "../../../components/ui/textarea";
// import { Checkbox } from "../../../components/ui/checkbox";
// import { Badge } from "../../../components/ui/badge";
// import type { Student, StudentFormData, Course } from "../../../types/student";

// interface FormStudentDialogProps {
//   open: boolean;
//   onClose: () => void;
//   onSubmit: (data: StudentFormData) => Promise<void>;
//   student?: Student | null;
//   mode: "create" | "edit";
//   availableCourses: Course[];
//   existingCourseIds?: string[];
// }

// export function FormStudentDialog({
//   open,
//   onClose,
//   onSubmit,
//   student,
//   mode,
//   availableCourses,
//   existingCourseIds = [],
// }: FormStudentDialogProps) {
//   const [loading, setLoading] = useState(false);
//   const [formData, setFormData] = useState<StudentFormData>({
//     name: "",
//     email: "",
//     phone: "",
//     enrollment_date: new Date().toISOString().split("T")[0],
//     batch: "",
//     status: "active",
//     date_of_birth: "",
//     gender: undefined,
//     address: "",
//     emergency_contact: "",
//     emergency_phone: "",
//     notes: "",
//     course_ids: [],
//   });

//   // Populate form when editing
//   useEffect(() => {
//     if (student && mode === "edit") {
//       setFormData({
//         name: student.name,
//         email: student.email,
//         phone: student.phone || "",
//         enrollment_date: student.enrollment_date,
//         batch: student.batch,
//         status: student.status,
//         date_of_birth: student.date_of_birth || "",
//         gender: student.gender,
//         address: student.address || "",
//         emergency_contact: student.emergency_contact || "",
//         emergency_phone: student.emergency_phone || "",
//         notes: student.notes || "",
//         course_ids: existingCourseIds,
//       });
//     } else if (mode === "create") {
//       // Reset form for create mode
//       setFormData({
//         name: "",
//         email: "",
//         phone: "",
//         enrollment_date: new Date().toISOString().split("T")[0],
//         batch: "",
//         status: "active",
//         date_of_birth: "",
//         gender: undefined,
//         address: "",
//         emergency_contact: "",
//         emergency_phone: "",
//         notes: "",
//         course_ids: [],
//       });
//     }
//   }, [student, mode, open, existingCourseIds]);

//   const handleChange = (
//     field: keyof StudentFormData,
//     value: string | undefined | string[]
//   ): void => {
//     setFormData((prev) => ({
//       ...prev,
//       [field]: value,
//     }));
//   };

//   const handleCourseToggle = (courseId: string) => {
//     setFormData((prev) => {
//       const currentCourses = prev.course_ids || [];
//       const isSelected = currentCourses.includes(courseId);

//       return {
//         ...prev,
//         course_ids: isSelected
//           ? currentCourses.filter((id) => id !== courseId)
//           : [...currentCourses, courseId],
//       };
//     });
//   };

//   const handleSubmit = async (e: React.FormEvent) => {
//     e.preventDefault();
//     setLoading(true);
//     try {
//       await onSubmit(formData);
//       onClose();
//     } catch (error) {
//       console.error("Form submit error:", error);
//     } finally {
//       setLoading(false);
//     }
//   };

//   const selectedCoursesCount = formData.course_ids?.length || 0;

//   return (
//     <Dialog open={open} onOpenChange={onClose}>
//       <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto bg-gradient-to-br from-purple-50 via-pink-50 to-teal-50">
//         <DialogHeader>
//           <DialogTitle className="text-2xl font-bold text-[#333333]">
//             {mode === "create" ? "Add New Student" : "Edit Student"}
//           </DialogTitle>
//           <DialogDescription className="text-[#666666]">
//             {mode === "create"
//               ? "Fill in the student information to create a new record."
//               : "Update the student information below."}
//           </DialogDescription>
//         </DialogHeader>

//         <form onSubmit={handleSubmit} className="space-y-6 mt-4">
//           {/* Basic Information */}
//           <div className="space-y-4">
//             <h3 className="text-lg font-semibold text-[#333333]">
//               Basic Information
//             </h3>

//             <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
//               <div className="space-y-2">
//                 <Label htmlFor="name" className="text-[#333333]">
//                   Full Name <span className="text-red-500">*</span>
//                 </Label>
//                 <Input
//                   id="name"
//                   name="name"
//                   autoComplete="name"
//                   value={formData.name}
//                   onChange={(e) => handleChange("name", e.target.value)}
//                   required
//                   className="bg-white/60 border-white/30 focus:border-[#C2922E]"
//                 />
//               </div>

//               <div className="space-y-2">
//                 <Label htmlFor="email" className="text-[#333333]">
//                   Email <span className="text-red-500">*</span>
//                 </Label>
//                 <Input
//                   id="email"
//                   name="email"
//                   type="email"
//                   autoComplete="email"
//                   value={formData.email}
//                   onChange={(e) => handleChange("email", e.target.value)}
//                   required
//                   className="bg-white/60 border-white/30 focus:border-[#C2922E]"
//                 />
//               </div>

//               <div className="space-y-2">
//                 <Label htmlFor="phone" className="text-[#333333]">
//                   Phone
//                 </Label>
//                 <Input
//                   id="phone"
//                   name="phone"
//                   type="tel"
//                   autoComplete="tel"
//                   value={formData.phone}
//                   onChange={(e) => handleChange("phone", e.target.value)}
//                   className="bg-white/60 border-white/30 focus:border-[#C2922E]"
//                 />
//               </div>

//               <div className="space-y-2">
//                 <Label htmlFor="date_of_birth" className="text-[#333333]">
//                   Date of Birth
//                 </Label>
//                 <Input
//                   id="date_of_birth"
//                   name="date_of_birth"
//                   type="date"
//                   autoComplete="bday"
//                   value={formData.date_of_birth}
//                   onChange={(e) => handleChange("date_of_birth", e.target.value)}
//                   className="bg-white/60 border-white/30 focus:border-[#C2922E]"
//                 />
//               </div>

//               <div className="space-y-2">
//                 <Label htmlFor="gender" className="text-[#333333]">
//                   Gender
//                 </Label>
//                 <Select
//                   value={formData.gender}
//                   onValueChange={(value: string) =>
//                     handleChange("gender", value as 'male' | 'female' | 'other')
//                   }
//                 >
//                   <SelectTrigger className="bg-white/60 border-white/30 focus:border-[#C2922E]">
//                     <SelectValue placeholder="Select gender" />
//                   </SelectTrigger>
//                   <SelectContent>
//                     <SelectItem value="male">Male</SelectItem>
//                     <SelectItem value="female">Female</SelectItem>
//                     <SelectItem value="other">Other</SelectItem>
//                   </SelectContent>
//                 </Select>
//               </div>
//             </div>

//             <div className="space-y-2">
//               <Label htmlFor="address" className="text-[#333333]">
//                 Address
//               </Label>
//               <Textarea
//                 id="address"
//                 value={formData.address}
//                 onChange={(e) => handleChange("address", e.target.value)}
//                 className="bg-white/60 border-white/30 focus:border-[#C2922E]"
//                 rows={2}
//               />
//             </div>
//           </div>

//           {/* Enrollment Information */}
//           <div className="space-y-4">
//             <h3 className="text-lg font-semibold text-[#333333]">
//               Enrollment Information
//             </h3>

//             <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
//               <div className="space-y-2">
//                 <Label htmlFor="enrollment_date" className="text-[#333333]">
//                   Enrollment Date <span className="text-red-500">*</span>
//                 </Label>
//                 <Input
//                   id="enrollment_date"
//                   type="date"
//                   value={formData.enrollment_date}
//                   onChange={(e) =>
//                     handleChange("enrollment_date", e.target.value)
//                   }
//                   required
//                   className="bg-white/60 border-white/30 focus:border-[#C2922E]"
//                 />
//               </div>

//               <div className="space-y-2">
//                 <Label htmlFor="batch" className="text-[#333333]">
//                   Batch <span className="text-red-500">*</span>
//                 </Label>
//                 <Input
//                   id="batch"
//                   value={formData.batch}
//                   onChange={(e) => handleChange("batch", e.target.value)}
//                   placeholder="e.g., Morning A"
//                   required
//                   className="bg-white/60 border-white/30 focus:border-[#C2922E]"
//                 />
//               </div>

//               <div className="space-y-2">
//                 <Label htmlFor="status" className="text-[#333333]">
//                   Status <span className="text-red-500">*</span>
//                 </Label>
//                 <Select
//                   value={formData.status}
//                   onValueChange={(value: string) =>
//                     handleChange("status", value as 'active' | 'inactive' | 'suspended' | 'graduated')
//                   }
//                 >
//                   <SelectTrigger className="bg-white/60 border-white/30 focus:border-[#C2922E]">
//                     <SelectValue />
//                   </SelectTrigger>
//                   <SelectContent>
//                     <SelectItem value="active">Active</SelectItem>
//                     <SelectItem value="inactive">Inactive</SelectItem>
//                     <SelectItem value="suspended">Suspended</SelectItem>
//                     <SelectItem value="graduated">Graduated</SelectItem>
//                   </SelectContent>
//                 </Select>
//               </div>
//             </div>
//           </div>

//           {/* Course Selection */}
//           <div className="space-y-4">
//             <div className="flex items-center justify-between">
//               <h3 className="text-lg font-semibold text-[#333333] flex items-center gap-2">
//                 <BookOpen className="h-5 w-5 text-[#870A5A]" />
//                 Course Enrollment
//               </h3>
//               <Badge className="bg-[#870A5A]/10 text-[#870A5A] border-[#870A5A]/20">
//                 {selectedCoursesCount} Selected
//               </Badge>
//             </div>

//             {availableCourses.length > 0 ? (
//               <div className="grid grid-cols-1 md:grid-cols-2 gap-3 max-h-60 overflow-y-auto p-4 bg-white/40 backdrop-blur-sm rounded-xl border border-white/30 shadow-inner">
//                 {availableCourses.map((course) => {
//                   const isSelected = formData.course_ids?.includes(course.id) || false;

//                   return (
//                     <div
//                       key={course.id}
//                       className={`flex items-start space-x-3 p-4 rounded-xl border-2 transition-all duration-200 ${
//                         isSelected
//                           ? "border-[#00843D] bg-gradient-to-br from-green-50 to-emerald-50"
//                           : "border-white/50 bg-white/60 hover:border-[#00843D]/50 hover:shadow-md"
//                       }`}
//                       onClick={() => handleCourseToggle(course.id)}
//                     >
//                       <Checkbox
//                         id={`course-${course.id}`}
//                         checked={isSelected}
//                         onCheckedChange={() => handleCourseToggle(course.id)}
//                         className="mt-1"
//                       />
//                       <div className="flex-1">
//                         <label
//                           htmlFor={`course-${course.id}`}
//                           className="text-sm font-semibold text-[#333333] cursor-pointer block"
//                         >
//                           {course.title}
//                         </label>
//                         <p className="text-xs text-[#666666] mt-1">
//                           {course.category} • {course.level}
//                         </p>
//                       </div>
//                     </div>
//                   );
//                 })}
//               </div>
//             ) : (
//               <div className="text-center py-8 bg-white/40 backdrop-blur-sm rounded-xl border border-white/30">
//                 <BookOpen className="h-12 w-12 mx-auto text-gray-400 mb-2" />
//                 <p className="text-sm text-[#666666]">No courses available</p>
//               </div>
//             )}
//           </div>

//           {/* Emergency Contact */}
//           <div className="space-y-4">
//             <h3 className="text-lg font-semibold text-[#333333]">
//               Emergency Contact
//             </h3>

//             <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
//               <div className="space-y-2">
//                 <Label htmlFor="emergency_contact" className="text-[#333333]">
//                   Contact Name
//                 </Label>
//                 <Input
//                   id="emergency_contact"
//                   value={formData.emergency_contact}
//                   onChange={(e) =>
//                     handleChange("emergency_contact", e.target.value)
//                   }
//                   className="bg-white/60 border-white/30 focus:border-[#C2922E]"
//                 />
//               </div>

//               <div className="space-y-2">
//                 <Label htmlFor="emergency_phone" className="text-[#333333]">
//                   Contact Phone
//                 </Label>
//                 <Input
//                   id="emergency_phone"
//                   type="tel"
//                   value={formData.emergency_phone}
//                   onChange={(e) =>
//                     handleChange("emergency_phone", e.target.value)
//                   }
//                   className="bg-white/60 border-white/30 focus:border-[#C2922E]"
//                 />
//               </div>
//             </div>
//           </div>

//           {/* Notes */}
//           <div className="space-y-2">
//             <Label htmlFor="notes" className="text-[#333333]">
//               Notes
//             </Label>
//             <Textarea
//               id="notes"
//               value={formData.notes}
//               onChange={(e) => handleChange("notes", e.target.value)}
//               className="bg-white/60 border-white/30 focus:border-[#C2922E]"
//               rows={3}
//               placeholder="Additional notes about the student..."
//             />
//           </div>

//           {/* Actions */}
//           <div className="flex justify-end gap-3 pt-4 border-t border-white/30">
//             <Button
//               type="button"
//               variant="outline"
//               onClick={onClose}
//               disabled={loading}
//               className="border-white/30 bg-white/40 hover:bg-white/60"
//             >
//               Cancel
//             </Button>
//             <Button
//               type="submit"
//               disabled={loading}
//               className="bg-gradient-to-r from-[#870A5A] to-[#a30d6f] hover:from-[#a30d6f] hover:to-[#870A5A] text-white shadow-lg"
//             >
//               {loading
//                 ? "Saving..."
//                 : mode === "create"
//                 ? "Create Student"
//                 : "Update Student"}
//             </Button>
//           </div>
//         </form>
//       </DialogContent>
//     </Dialog>
//   );
// }
// components/FormStudentDialog.tsx - FIXED VERSION

import { useState, useEffect } from "react";
import { X, BookOpen } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "../../../components/ui/dialog";
import { Button } from "../../../components/ui/button";
import { Input } from "../../../components/ui/input";
import { Label } from "../../../components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../../../components/ui/select";
import { Textarea } from "../../../components/ui/textarea";
import { Checkbox } from "../../../components/ui/checkbox";
import { Badge } from "../../../components/ui/badge";
import type { Student, StudentFormData, Course } from "../../../types/student";

interface FormStudentDialogProps {
  open: boolean;
  onClose: () => void;
  onSubmit: (data: StudentFormData) => Promise<void>;
  student?: Student | null;
  mode: "create" | "edit";
  availableCourses: Course[];
  existingCourseIds?: string[];
}

export function FormStudentDialog({
  open,
  onClose,
  onSubmit,
  student,
  mode,
  availableCourses,
  existingCourseIds = [],
}: FormStudentDialogProps) {
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState<StudentFormData>({
    name: "",
    email: "",
    phone: "",
    enrollment_date: new Date().toISOString().split("T")[0],
    batch: "",
    status: "active",
    date_of_birth: "",
    gender: undefined,
    address: "",
    emergency_contact: "",
    emergency_phone: "",
    notes: "",
    course_ids: [],
  });

  // Populate form when editing
  useEffect(() => {
    if (student && mode === "edit") {
      setFormData({
        name: student.name,
        email: student.email,
        phone: student.phone || "",
        enrollment_date: student.enrollment_date,
        batch: student.batch,
        status: student.status,
        date_of_birth: student.date_of_birth || "",
        gender: student.gender,
        address: student.address || "",
        emergency_contact: student.emergency_contact || "",
        emergency_phone: student.emergency_phone || "",
        notes: student.notes || "",
        course_ids: existingCourseIds,
      });
    } else if (mode === "create") {
      // Reset form for create mode
      setFormData({
        name: "",
        email: "",
        phone: "",
        enrollment_date: new Date().toISOString().split("T")[0],
        batch: "",
        status: "active",
        date_of_birth: "",
        gender: undefined,
        address: "",
        emergency_contact: "",
        emergency_phone: "",
        notes: "",
        course_ids: [],
      });
    }
  }, [student, mode, open, existingCourseIds]);

  const handleChange = (
    field: keyof StudentFormData,
    value: string | undefined | string[]
  ): void => {
    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  // FIX: Use a more stable course toggle handler
  const handleCourseToggle = (courseId: string) => {
    setFormData((prev) => {
      const currentCourses = prev.course_ids || [];
      const isSelected = currentCourses.includes(courseId);

      return {
        ...prev,
        course_ids: isSelected
          ? currentCourses.filter((id) => id !== courseId)
          : [...currentCourses, courseId],
      };
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      await onSubmit(formData);
      onClose();
    } catch (error) {
      console.error("Form submit error:", error);
    } finally {
      setLoading(false);
    }
  };

  const selectedCoursesCount = formData.course_ids?.length || 0;

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto bg-[var(--color-pure-white)]">
        <DialogHeader>
          <DialogTitle className="text-2xl font-bold text-[#333333]">
            {mode === "create" ? "Add New Student" : "Edit Student"}
          </DialogTitle>
          <DialogDescription className="text-[#666666]">
            {mode === "create"
              ? "Fill in the student information to create a new record."
              : "Update the student information below."}
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-6 mt-4">
          {/* Basic Information */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-[#333333]">
              Basic Information
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="name" className="text-[#333333]">
                  Full Name <span className="text-red-500">*</span>
                </Label>
                <Input
                  id="name"
                  name="name"
                  autoComplete="name"
                  value={formData.name}
                  onChange={(e) => handleChange("name", e.target.value)}
                  required
                  className="bg-white/60 border-white/30 focus:border-[#C2922E]"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="email" className="text-[#333333]">
                  Email <span className="text-red-500">*</span>
                </Label>
                <Input
                  id="email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  value={formData.email}
                  onChange={(e) => handleChange("email", e.target.value)}
                  required
                  className="bg-white/60 border-white/30 focus:border-[#C2922E]"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="phone" className="text-[#333333]">
                  Phone
                </Label>
                <Input
                  id="phone"
                  name="phone"
                  type="tel"
                  autoComplete="tel"
                  value={formData.phone}
                  onChange={(e) => handleChange("phone", e.target.value)}
                  className="bg-white/60 border-white/30 focus:border-[#C2922E]"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="date_of_birth" className="text-[#333333]">
                  Date of Birth
                </Label>
                <Input
                  id="date_of_birth"
                  name="date_of_birth"
                  type="date"
                  autoComplete="bday"
                  value={formData.date_of_birth}
                  onChange={(e) => handleChange("date_of_birth", e.target.value)}
                  className="bg-white/60 border-white/30 focus:border-[#C2922E]"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="gender" className="text-[#333333]">
                  Gender
                </Label>
                <Select
                  value={formData.gender}
                  onValueChange={(value: string) =>
                    handleChange("gender", value as 'male' | 'female' | 'other')
                  }
                >
                  <SelectTrigger className="bg-white/60 border-white/30 focus:border-[#C2922E]">
                    <SelectValue placeholder="Select gender" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="male">Male</SelectItem>
                    <SelectItem value="female">Female</SelectItem>
                    <SelectItem value="other">Other</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="address" className="text-[#333333]">
                Address
              </Label>
              <Textarea
                id="address"
                value={formData.address}
                onChange={(e) => handleChange("address", e.target.value)}
                className="bg-white/60 border-white/30 focus:border-[#C2922E]"
                rows={2}
              />
            </div>
          </div>

          {/* Enrollment Information */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-[#333333]">
              Enrollment Information
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="space-y-2">
                <Label htmlFor="enrollment_date" className="text-[#333333]">
                  Enrollment Date <span className="text-red-500">*</span>
                </Label>
                <Input
                  id="enrollment_date"
                  type="date"
                  value={formData.enrollment_date}
                  onChange={(e) =>
                    handleChange("enrollment_date", e.target.value)
                  }
                  required
                  className="bg-white/60 border-white/30 focus:border-[#C2922E]"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="batch" className="text-[#333333]">
                  Batch <span className="text-red-500">*</span>
                </Label>
                <Input
                  id="batch"
                  value={formData.batch}
                  onChange={(e) => handleChange("batch", e.target.value)}
                  placeholder="e.g., Morning A"
                  required
                  className="bg-white/60 border-white/30 focus:border-[#C2922E]"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="status" className="text-[#333333]">
                  Status <span className="text-red-500">*</span>
                </Label>
                <Select
                  value={formData.status}
                  onValueChange={(value: string) =>
                    handleChange("status", value as 'active' | 'inactive' | 'suspended' | 'graduated')
                  }
                >
                  <SelectTrigger className="bg-white/60 border-white/30 focus:border-[#C2922E]">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="active">Active</SelectItem>
                    <SelectItem value="inactive">Inactive</SelectItem>
                    <SelectItem value="suspended">Suspended</SelectItem>
                    <SelectItem value="graduated">Graduated</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </div>

          {/* Course Selection - FIXED */}
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-semibold text-[#333333] flex items-center gap-2">
                <BookOpen className="h-5 w-5 text-[#00843D]" />
                Course Enrollment
              </h3>
              <Badge className="bg-[#00843D]/10 text-[#00843D] border-[#00843D]/20">
                {selectedCoursesCount} Selected
              </Badge>
            </div>

            {availableCourses.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 max-h-60 overflow-y-auto p-4 bg-white/40 backdrop-blur-sm rounded-xl border border-white/30 shadow-inner">
                {availableCourses.map((course) => {
                  const isSelected = formData.course_ids?.includes(course.id) || false;

                  return (
                    <div
                      key={course.id}
                      className={`flex items-start space-x-3 p-4 rounded-xl border-2 transition-all duration-200 ${isSelected
                        ? "border-[#870A5A] bg-gradient-to-br from-purple-50 to-pink-50"
                        : "border-white/50 bg-white/60 hover:border-[#870A5A]/50 hover:shadow-md"
                        }`}
                    >
                      {/* FIX: Remove onClick from div, only use Checkbox */}
                      <Checkbox
                        id={`course-${course.id}`}
                        checked={isSelected}
                        onCheckedChange={() => handleCourseToggle(course.id)}
                        className="mt-1"
                      />
                      <label
                        htmlFor={`course-${course.id}`}
                        className="flex-1 cursor-pointer"
                      >
                        <div className="text-sm font-semibold text-[#333333]">
                          {course.title}
                        </div>
                        <p className="text-xs text-[#666666] mt-1">
                          {course.category} • {course.level}
                        </p>
                      </label>
                    </div>
                  );
                })}
              </div>
            ) : (
              <div className="text-center py-8 bg-white/40 backdrop-blur-sm rounded-xl border border-white/30">
                <BookOpen className="h-12 w-12 mx-auto text-gray-400 mb-2" />
                <p className="text-sm text-[#666666]">No courses available</p>
              </div>
            )}
          </div>

          {/* Emergency Contact */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-[#333333]">
              Emergency Contact
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="emergency_contact" className="text-[#333333]">
                  Contact Name
                </Label>
                <Input
                  id="emergency_contact"
                  value={formData.emergency_contact}
                  onChange={(e) =>
                    handleChange("emergency_contact", e.target.value)
                  }
                  className="bg-white/60 border-white/30 focus:border-[#C2922E]"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="emergency_phone" className="text-[#333333]">
                  Contact Phone
                </Label>
                <Input
                  id="emergency_phone"
                  type="tel"
                  value={formData.emergency_phone}
                  onChange={(e) =>
                    handleChange("emergency_phone", e.target.value)
                  }
                  className="bg-white/60 border-white/30"
                />
              </div>
            </div>
          </div>

          {/* Notes */}
          <div className="space-y-2">
            <Label htmlFor="notes" className="text-[#333333]">
              Notes
            </Label>
            <Textarea
              id="notes"
              value={formData.notes}
              onChange={(e) => handleChange("notes", e.target.value)}
              className="bg-white/60 border-white/30"
              rows={3}
              placeholder="Additional notes about the student..."
            />
          </div>

          {/* Actions */}
          <div className="flex justify-end gap-3 pt-4 border-t border-white/30">
            <Button
              type="button"
              variant="outline"
              onClick={onClose}
              disabled={loading}
              className="border-white/30 bg-white/40 hover:bg-white/60"
            >
              Cancel
            </Button>
            <Button
              type="submit"
              disabled={loading}
              className="bg-gradient-to-r from-[#00843D] to-[#00662F] hover:from-[#00662F] hover:to-[#00843D] text-white shadow-lg"
            >
              {loading
                ? "Saving..."
                : mode === "create"
                  ? "Create Student"
                  : "Update Student"}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}