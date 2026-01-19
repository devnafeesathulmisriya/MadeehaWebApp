// import { Plus, Search, Mail, Phone, BookOpen, Users, Star } from "lucide-react";
// import { Button } from "../../components/ui/button";
// import { Input } from "../../components/ui/input";
// import { Card } from "../../components/ui/card";
// import { Badge } from "../../components/ui/badge";
// import { Avatar, AvatarFallback } from "../../components/ui/avatar";
// import { motion, Variants } from "framer-motion";

// const teachers = [
//   {
//     id: 1,
//     name: "Sheikh Ahmad Al-Mansour",
//     initials: "AA",
//     role: "Senior Quran Teacher",
//     email: "ahmad.mansour@academy.com",
//     phone: "+1 (555) 123-4567",
//     courses: 5,
//     students: 124,
//     rating: 4.9,
//     specializations: ["Tajweed", "Qiraat", "Hifz"],
//     experience: "15+ years",
//     availability: "Full-time",
//   },
//   {
//     id: 2,
//     name: "Dr. Aisha Rahman",
//     initials: "AR",
//     role: "Islamic History Professor",
//     email: "aisha.rahman@academy.com",
//     phone: "+1 (555) 234-5678",
//     courses: 3,
//     students: 89,
//     rating: 4.8,
//     specializations: ["Islamic History", "Civilization", "Culture"],
//     experience: "12 years",
//     availability: "Full-time",
//   },
//   {
//     id: 3,
//     name: "Ustadh Yusuf Ibrahim",
//     initials: "YI",
//     role: "Arabic Language Instructor",
//     email: "yusuf.ibrahim@academy.com",
//     phone: "+1 (555) 345-6789",
//     courses: 4,
//     students: 156,
//     rating: 4.9,
//     specializations: ["Arabic Grammar", "Conversation", "Literature"],
//     experience: "10 years",
//     availability: "Full-time",
//   },
//   {
//     id: 4,
//     name: "Sheikh Omar Hassan",
//     initials: "OH",
//     role: "Fiqh & Jurisprudence Scholar",
//     email: "omar.hassan@academy.com",
//     phone: "+1 (555) 456-7890",
//     courses: 3,
//     students: 67,
//     rating: 4.7,
//     specializations: ["Fiqh", "Usul al-Fiqh", "Islamic Law"],
//     experience: "18 years",
//     availability: "Part-time",
//   },
//   {
//     id: 5,
//     name: "Dr. Fatima Zahra",
//     initials: "FZ",
//     role: "Islamic Ethics Teacher",
//     email: "fatima.zahra@academy.com",
//     phone: "+1 (555) 567-8901",
//     courses: 2,
//     students: 98,
//     rating: 4.9,
//     specializations: ["Islamic Ethics", "Character Building", "Youth Education"],
//     experience: "8 years",
//     availability: "Full-time",
//   },
//   {
//     id: 6,
//     name: "Qari Abdullah",
//     initials: "QA",
//     role: "Quran Recitation Master",
//     email: "abdullah.qari@academy.com",
//     phone: "+1 (555) 678-9012",
//     courses: 2,
//     students: 145,
//     rating: 5.0,
//     specializations: ["Hifz Program", "Tajweed", "Recitation"],
//     experience: "20+ years",
//     availability: "Full-time",
//   },
// ];


// export function Teachers() {
//   // Animation variants
//   const gridVariants: Variants = {
//     hidden: { opacity: 0 },
//     visible: {
//       opacity: 1,
//       transition: {
//         staggerChildren: 0.07
//       }
//     }
//   };
//   const cardVariants: Variants = {
//     hidden: { opacity: 0, y: 30, scale: 0.95 },
//     visible: {
//       opacity: 1,
//       y: 0,
//       scale: 1,
//       transition: {
//         duration: 0.5,
//         ease: "easeOut" as const
//       }
//     }
//   };

//   return (
//     <div className="p-6 space-y-6 bg-gradient-to-br from-purple-50 via-pink-50 to-teal-50 min-h-screen">
//       {/* Header */}
//       <motion.div
//         initial={{ opacity: 0, y: -20 }}
//         animate={{ opacity: 1, y: 0 }}
//         transition={{ duration: 0.6 }}>
//         <div className="flex items-center justify-between">
//           <div>
//             <h1 className="text-3xl font-bold text-[#333333] mb-2">Teachers Directory</h1>
//             <p className="text-[#666666]">Manage faculty members and instructors</p>
//           </div>
//           <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
//             <Button className="bg-gradient-to-r from-[#870A5A] to-[#a30d6f] hover:from-[#a30d6f] hover:to-[#870A5A] text-white shadow-lg">
//               <Plus className="w-4 h-4 mr-2" />
//               Add Teacher
//             </Button>
//           </motion.div>
//         </div>
//       </motion.div>

//       {/* Search */}
//       <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.15 }}>
//         <Card className="p-4 bg-white/40 backdrop-blur-xl border border-white/20 shadow-xl rounded-2xl">
//           <div className="relative">
//             <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#6F8E98] pointer-events-none z-10" />
//             <Input
//               type="search"
//               placeholder="Search teachers by name, subject, or specialization..."
//               className="pl-10 bg-white/60 backdrop-blur-md border-white/30 focus:border-[#204B62] focus:bg-white/80 transition-all shadow-lg rounded-xl"
//             />
//           </div>
//         </Card>
//       </motion.div>

//       {/* Teachers Grid */}
//       <motion.div
//         className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
//         variants={gridVariants}
//         initial="hidden"
//         animate="visible"
//       >
//         {teachers.map((teacher) => (
//           <motion.div variants={cardVariants} key={teacher.id} whileHover={{ y: -5, scale: 1.02 }}>
//             <Card className="p-6 bg-white/40 backdrop-blur-xl border border-white/20 shadow-xl hover:shadow-2xl transition-all rounded-2xl group relative overflow-hidden">
//               <div className="absolute inset-0 bg-gradient-to-br from-transparent via-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
//               <div className="flex items-start gap-4 mb-4 relative z-10">
//                 <Avatar className="w-16 h-16 bg-gradient-to-br from-[#870A5A] to-[#441154] shadow-lg">
//                   <AvatarFallback className="text-white text-lg">{teacher.initials}</AvatarFallback>
//                 </Avatar>
//                 <div className="flex-1">
//                   <h3 className="text-lg font-semibold text-[#333333] mb-1 group-hover:text-[#870A5A] transition-colors">{teacher.name}</h3>
//                   <p className="text-sm text-[#666666]">{teacher.role}</p>
//                 </div>
//               </div>
//               <div className="space-y-3 mb-4">
//                 <div className="flex items-center gap-2 text-sm text-[#666666]">
//                   <Mail className="w-4 h-4 text-[#204B62]" />
//                   <span className="truncate">{teacher.email}</span>
//                 </div>
//                 <div className="flex items-center gap-2 text-sm text-[#666666]">
//                   <Phone className="w-4 h-4 text-[#204B62]" />
//                   <span>{teacher.phone}</span>
//                 </div>
//               </div>
//               <div className="flex items-center gap-4 mb-4 text-sm">
//                 <div className="flex items-center gap-1">
//                   <BookOpen className="w-4 h-4 text-[#204B62]" />
//                   <span className="text-[#333333]">{teacher.courses} courses</span>
//                 </div>
//                 <div className="flex items-center gap-1">
//                   <Users className="w-4 h-4 text-[#204B62]" />
//                   <span className="text-[#333333]">{teacher.students} students</span>
//                 </div>
//                 <div className="flex items-center gap-1">
//                   <Star className="w-4 h-4 text-yellow-400 fill-yellow-400" />
//                   <span className="text-[#333333]">{teacher.rating}</span>
//                 </div>
//               </div>
//               <div className="space-y-3 mb-4">
//                 <div>
//                   <p className="text-xs text-[#666666] mb-2">Specializations</p>
//                   <div className="flex flex-wrap gap-2">
//                     {teacher.specializations.map((spec, idx) => (
//                       <Badge key={idx} className="bg-[#6F8E98]/10 text-[#204B62] text-xs backdrop-blur-sm shadow-sm">
//                         {spec}
//                       </Badge>
//                     ))}
//                   </div>
//                 </div>
//                 <div className="flex items-center justify-between text-xs">
//                   <span className="text-[#666666]">Experience: <span className="text-[#333333]">{teacher.experience}</span></span>
//                   <Badge className={`${teacher.availability === "Full-time" ? "bg-green-100 text-green-700" : "bg-blue-100 text-blue-700"} shadow-md`}>
//                     {teacher.availability}
//                   </Badge>
//                 </div>
//               </div>
//               <div className="flex gap-2">
//                 <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} className="flex-1">
//                   <Button className="w-full bg-gradient-to-r from-[#870A5A] to-[#a30d6f] hover:from-[#a30d6f] hover:to-[#870A5A] text-white text-sm shadow-lg">
//                     View Profile
//                   </Button>
//                 </motion.div>
//                 <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} className="flex-1">
//                   <Button variant="outline" className="w-full border-white/30 bg-white/40 backdrop-blur-md text-[#441154] hover:bg-gradient-to-r hover:from-[#441154] hover:to-[#531565] hover:text-white shadow-lg">
//                     Assign Course
//                   </Button>
//                 </motion.div>
//               </div>
//               {/* Optional: Bottom shine effect */}
//               <motion.div
//                 className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-white/40 to-transparent"
//                 initial={{ x: "-100%" }}
//                 whileHover={{ x: "100%" }}
//                 transition={{ duration: 0.8, ease: "easeInOut" as const }}
//               />
//             </Card>
//           </motion.div>
//         ))}
//       </motion.div>
//     </div>
//   );
// }
// pages/Teachers.tsx

import { useState } from "react";
import { Plus, Search, Mail, Phone, BookOpen, Users, Star, Edit2, Trash2, Eye, Loader2, AlertCircle } from "lucide-react";
import { Button } from "../../components/ui/button";
import { Input } from "../../components/ui/input";
import { Card } from "../../components/ui/card";
import { Badge } from "../../components/ui/badge";
import { Avatar, AvatarFallback } from "../../components/ui/avatar";
import { motion, Variants } from "framer-motion";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "../../components/ui/alert-dialog";
import { Alert, AlertDescription } from "../../components/ui/alert";
import { useTeachers } from "../../hooks/useTeachers";
import { TeacherFormDialog } from '../../pages/teacher/components/TeacherFormDialog';
import { TeacherViewDialog } from "../../pages/teacher/components/TeacherViewDialog";
import { Teacher, TeacherFormData } from "../../types/teacher";


export function Teachers() {
  const {
    teachers,
    loading,
    error,
    createTeacher,
    updateTeacher,
    deleteTeacher,
  } = useTeachers();

  const [searchQuery, setSearchQuery] = useState("");
  const [formDialogOpen, setFormDialogOpen] = useState(false);
  const [viewDialogOpen, setViewDialogOpen] = useState(false);
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [selectedTeacher, setSelectedTeacher] = useState<Teacher | null>(null);
  const [teacherToDelete, setTeacherToDelete] = useState<Teacher | null>(null);
  const [actionError, setActionError] = useState<string | null>(null);

  // Filter teachers based on search query
  const filteredTeachers = teachers.filter((teacher) => {
    const query = searchQuery.toLowerCase();
    return (
      teacher.name.toLowerCase().includes(query) ||
      teacher.role.toLowerCase().includes(query) ||
      teacher.email.toLowerCase().includes(query) ||
      teacher.specializations.some((spec) =>
        spec.toLowerCase().includes(query)
      )
    );
  });

  const handleAddTeacher = () => {
    setSelectedTeacher(null);
    setFormDialogOpen(true);
    setActionError(null);
  };

  const handleEditTeacher = (teacher: Teacher) => {
    setSelectedTeacher(teacher);
    setFormDialogOpen(true);
    setActionError(null);
  };

  const handleViewTeacher = (teacher: Teacher) => {
    console.log("View teacher clicked:", teacher.name);
    setSelectedTeacher(teacher);
    setViewDialogOpen(true);
  };

  const handleDeleteClick = (teacher: Teacher) => {
    console.log("Delete teacher clicked:", teacher.name);
    setTeacherToDelete(teacher);
    setDeleteDialogOpen(true);
    setActionError(null);
  };

  const handleDeleteConfirm = async () => {
    if (!teacherToDelete) return;

    const result = await deleteTeacher(teacherToDelete.id);
    if (result.error) {
      setActionError(result.error);
    } else {
      setDeleteDialogOpen(false);
      setTeacherToDelete(null);
    }
  };

  const handleFormSubmit = async (data: TeacherFormData) => {
    if (selectedTeacher) {
      return await updateTeacher(selectedTeacher.id, data);
    } else {
      return await createTeacher(data);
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

  // Animation variants
  const gridVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.07,
      },
    },
  };

  const cardVariants: Variants = {
    hidden: { opacity: 0, y: 30, scale: 0.95 },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        duration: 0.5,
        ease: "easeOut" as const,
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
      >
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-[#333333] mb-2">
              Teachers Directory
            </h1>
            <p className="text-[#666666]">
              Manage faculty members and instructors
            </p>
          </div>
          <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
            <Button
              onClick={handleAddTeacher}
              className="bg-gradient-to-r from-[#00843D] to-[#00662F] hover:from-[#00662F] hover:to-[#00843D] text-white shadow-lg"
            >
              <Plus className="w-4 h-4 mr-2" />
              Add Teacher
            </Button>
          </motion.div>
        </div>
      </motion.div>

      {/* Error Alert */}
      {error && (
        <Alert variant="destructive">
          <AlertCircle className="h-4 w-4" />
          <AlertDescription>{error}</AlertDescription>
        </Alert>
      )}

      {/* Search */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.15 }}
      >
        <Card className="p-4 bg-white/40 backdrop-blur-xl border border-white/20 shadow-xl rounded-2xl">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#6F8E98] pointer-events-none z-10" />
            <Input
              type="search"
              placeholder="Search teachers by name, subject, or specialization..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10 bg-white/60 backdrop-blur-md border-white/30 focus:border-[#204B62] focus:bg-white/80 transition-all shadow-lg rounded-xl"
            />
          </div>
        </Card>
      </motion.div>

      {/* Loading State */}
      {loading ? (
        <div className="flex items-center justify-center py-20">
          <div className="text-center">
            <Loader2 className="w-12 h-12 animate-spin text-[#00843D] mx-auto mb-4" />
            <p className="text-[#666666]">Loading teachers...</p>
          </div>
        </div>
      ) : filteredTeachers.length === 0 ? (
        <Card className="p-12 bg-white/40 backdrop-blur-xl border border-white/20 shadow-xl rounded-2xl">
          <div className="text-center">
            <Users className="w-16 h-16 text-[#6F8E98] mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-[#333333] mb-2">
              {searchQuery ? "No teachers found" : "No teachers yet"}
            </h3>
            <p className="text-[#666666] mb-6">
              {searchQuery
                ? "Try adjusting your search criteria"
                : "Get started by adding your first teacher"}
            </p>
            {!searchQuery && (
              <Button
                onClick={handleAddTeacher}
                className="bg-gradient-to-r from-[#00843D] to-[#00662F] hover:from-[#00662F] hover:to-[#00843D] text-white"
              >
                <Plus className="w-4 h-4 mr-2" />
                Add Teacher
              </Button>
            )}
          </div>
        </Card>
      ) : (
        /* Teachers Grid */
        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          variants={gridVariants}
          initial="hidden"
          animate="visible"
        >
          {filteredTeachers.map((teacher) => (
            <motion.div
              variants={cardVariants}
              key={teacher.id}
              whileHover={{ y: -5, scale: 1.02 }}
              style={{ pointerEvents: 'auto' }}
            >
              <Card className="p-6 bg-white/40 backdrop-blur-xl border border-white/20 shadow-xl hover:shadow-2xl transition-all rounded-2xl group relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-transparent via-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />

                {/* Teacher Info */}
                <div className="flex items-start gap-4 mb-4 relative z-10">
                  <Avatar className="w-16 h-16 bg-gradient-to-br from-[#00843D] to-[#00662F] shadow-lg">
                    <AvatarFallback className="text-white text-lg">
                      {getInitials(teacher.name)}
                    </AvatarFallback>
                  </Avatar>
                  <div className="flex-1">
                    <h3 className="text-lg font-semibold text-[#333333] mb-1 group-hover:text-[#00843D] transition-colors">
                      {teacher.name}
                    </h3>
                    <p className="text-sm text-[#666666]">{teacher.role}</p>
                  </div>
                </div>

                {/* Contact Info */}
                <div className="space-y-3 mb-4">
                  <div className="flex items-center gap-2 text-sm text-[#666666]">
                    <Mail className="w-4 h-4 text-[#C2922E]" />
                    <span className="truncate">{teacher.email}</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-[#666666]">
                    <Phone className="w-4 h-4 text-[#C2922E]" />
                    <span>{teacher.phone}</span>
                  </div>
                </div>

                {/* Stats */}
                <div className="flex items-center gap-4 mb-4 text-sm">
                  <div className="flex items-center gap-1">
                    <BookOpen className="w-4 h-4 text-[#00843D]" />
                    <span className="text-[#333333]">{teacher.courses} courses</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Users className="w-4 h-4 text-[#7E0B0B]" />
                    <span className="text-[#333333]">{teacher.students} students</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Star className="w-4 h-4 text-yellow-400 fill-yellow-400" />
                    <span className="text-[#333333]">{teacher.rating}</span>
                  </div>
                </div>

                {/* Specializations & Experience */}
                <div className="space-y-3 mb-4">
                  <div>
                    <p className="text-xs text-[#666666] mb-2">Specializations</p>
                    <div className="flex flex-wrap gap-2">
                      {teacher.specializations.map((spec, idx) => (
                        <Badge
                          key={idx}
                          className="bg-[#C2922E]/10 text-[#C2922E] text-xs backdrop-blur-sm shadow-sm"
                        >
                          {spec}
                        </Badge>
                      ))}
                    </div>
                  </div>
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-[#666666]">
                      Experience:{" "}
                      <span className="text-[#333333]">{teacher.experience}</span>
                    </span>
                    <Badge
                      className={`${teacher.availability === "Full-time"
                        ? "bg-green-100 text-[#00843D]"
                        : "bg-blue-100 text-[#7E0B0B]"
                        } shadow-md`}
                    >
                      {teacher.availability}
                    </Badge>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="flex gap-2 relative z-10">
                  <Button
                    onClick={() => handleViewTeacher(teacher)}
                    className="flex-1 bg-gradient-to-r from-[#00843D] to-[#00662F] hover:from-[#00662F] hover:to-[#00843D] text-white text-sm shadow-lg transition-transform hover:scale-105 active:scale-95"
                  >
                    <Eye className="w-4 h-4 mr-1" />
                    View
                  </Button>
                  <Button
                    onClick={() => handleEditTeacher(teacher)}
                    variant="outline"
                    className="border-white/30 bg-white/40 backdrop-blur-md text-[#7E0B0B] hover:bg-gradient-to-r hover:from-[#7E0B0B] hover:to-[#5a0808] hover:text-white shadow-lg transition-transform hover:scale-105 active:scale-95"
                  >
                    <Edit2 className="w-4 h-4" />
                  </Button>
                  <Button
                    onClick={() => handleDeleteClick(teacher)}
                    variant="outline"
                    className="border-red-200 bg-red-50 text-red-600 hover:bg-red-600 hover:text-white shadow-lg transition-transform hover:scale-105 active:scale-95"
                  >
                    <Trash2 className="w-4 h-4" />
                  </Button>
                </div>

                {/* Bottom shine effect */}
                <motion.div
                  className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-white/40 to-transparent pointer-events-none"
                  initial={{ x: "-100%" }}
                  whileHover={{ x: "100%" }}
                  transition={{ duration: 0.8, ease: "easeInOut" as const }}
                />
              </Card>
            </motion.div>
          ))}
        </motion.div>
      )}

      {/* Form Dialog */}
      <TeacherFormDialog
        open={formDialogOpen}
        onOpenChange={setFormDialogOpen}
        teacher={selectedTeacher}
        onSubmit={handleFormSubmit}
      />

      {/* View Dialog */}
      <TeacherViewDialog
        open={viewDialogOpen}
        onOpenChange={setViewDialogOpen}
        teacher={selectedTeacher}
      />

      {/* Delete Confirmation Dialog */}
      <AlertDialog open={deleteDialogOpen} onOpenChange={setDeleteDialogOpen}>
        <AlertDialogContent className="bg-white/95 backdrop-blur-xl border-white/20">
          <AlertDialogHeader>
            <AlertDialogTitle>Are you sure?</AlertDialogTitle>
            <AlertDialogDescription>
              This will permanently delete {teacherToDelete?.name}. This action
              cannot be undone.
            </AlertDialogDescription>
          </AlertDialogHeader>
          {actionError && (
            <Alert variant="destructive">
              <AlertCircle className="h-4 w-4" />
              <AlertDescription>{actionError}</AlertDescription>
            </Alert>
          )}
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction
              onClick={handleDeleteConfirm}
              className="bg-red-600 hover:bg-red-700"
            >
              Delete
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}