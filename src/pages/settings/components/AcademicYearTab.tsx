// import { Save, Plus, Edit2, Trash2, Loader2, Calendar } from "lucide-react";
// import { useState } from "react";
// import { Button } from "../../../components/ui/button";
// import { Input } from "../../../components/ui/input";
// import { Label } from "../../../components/ui/label";
// import { Separator } from "../../../components/ui/separator";
// import {
//   Dialog,
//   DialogContent,
//   DialogDescription,
//   DialogFooter,
//   DialogHeader,
//   DialogTitle,
// } from "../../../components/ui/dialog";
// import {
//   useAcademicYear,
//   useCreateTermBreak,
//   useUpdateTermBreak,
//   useDeleteTermBreak,
//   useCreateAcademicYear,
// } from "../../../hooks/useSettings";

// // Simple date formatter
// const formatDate = (dateString: string) => {
//   const date = new Date(dateString);
//   return date.toLocaleDateString('en-US', { 
//     year: 'numeric', 
//     month: 'short', 
//     day: 'numeric' 
//   });
// };

// export default function AcademicYearTab() {
//   const { data: academicYear, isLoading } = useAcademicYear();
//   const createBreak = useCreateTermBreak();
//   const updateBreak = useUpdateTermBreak();
//   const deleteBreak = useDeleteTermBreak();
//   const createYear = useCreateAcademicYear();

//   const [showBreakDialog, setShowBreakDialog] = useState(false);
//   const [showYearDialog, setShowYearDialog] = useState(false);
//   const [showDeleteDialog, setShowDeleteDialog] = useState(false);
//   const [editingBreak, setEditingBreak] = useState<string | null>(null);
//   const [deletingBreakId, setDeletingBreakId] = useState<string | null>(null);

//   const [breakFormData, setBreakFormData] = useState({
//     break_name: "",
//     start_date: "",
//     end_date: "",
//     description: "",
//   });

//   const [yearFormData, setYearFormData] = useState({
//     year_name: "",
//     start_date: "",
//     end_date: "",
//   });

//   const handleAddBreak = () => {
//     setEditingBreak(null);
//     setBreakFormData({
//       break_name: "",
//       start_date: "",
//       end_date: "",
//       description: "",
//     });
//     setShowBreakDialog(true);
//   };

//   const handleEditBreak = (breakData: any) => {
//     setEditingBreak(breakData.id);
//     setBreakFormData({
//       break_name: breakData.break_name,
//       start_date: breakData.start_date,
//       end_date: breakData.end_date,
//       description: breakData.description || "",
//     });
//     setShowBreakDialog(true);
//   };

//   const handleSaveBreak = () => {
//     if (!breakFormData.break_name || !breakFormData.start_date || !breakFormData.end_date) {
//       alert("Please fill in all required fields");
//       return;
//     }

//     if (editingBreak) {
//       updateBreak.mutate(
//         {
//           breakId: editingBreak,
//           updates: {
//             break_name: breakFormData.break_name,
//             start_date: breakFormData.start_date,
//             end_date: breakFormData.end_date,
//             description: breakFormData.description,
//             academic_year_id: academicYear?.id || "",
//           },
//         },
//         {
//           onSuccess: () => {
//             setShowBreakDialog(false);
//             setEditingBreak(null);
//           },
//         }
//       );
//     } else {
//       if (!academicYear?.id) return;
//       createBreak.mutate(
//         {
//           academic_year_id: academicYear.id,
//           break_name: breakFormData.break_name,
//           start_date: breakFormData.start_date,
//           end_date: breakFormData.end_date,
//           description: breakFormData.description,
//         },
//         {
//           onSuccess: () => {
//             setShowBreakDialog(false);
//           },
//         }
//       );
//     }
//   };

//   const handleDeleteBreak = (breakId: string) => {
//     setDeletingBreakId(breakId);
//     setShowDeleteDialog(true);
//   };

//   const confirmDelete = () => {
//     if (deletingBreakId) {
//       deleteBreak.mutate(deletingBreakId, {
//         onSuccess: () => {
//           setShowDeleteDialog(false);
//           setDeletingBreakId(null);
//         },
//       });
//     }
//   };

//   const handleCreateYear = () => {
//     if (!yearFormData.year_name || !yearFormData.start_date || !yearFormData.end_date) {
//       alert("Please fill in all fields");
//       return;
//     }

//     createYear.mutate(
//       {
//         yearName: yearFormData.year_name,
//         startDate: yearFormData.start_date,
//         endDate: yearFormData.end_date,
//       },
//       {
//         onSuccess: () => {
//           setShowYearDialog(false);
//           setYearFormData({
//             year_name: "",
//             start_date: "",
//             end_date: "",
//           });
//         },
//       }
//     );
//   };

//   if (isLoading) {
//     return (
//       <div className="flex items-center justify-center p-12">
//         <Loader2 className="w-8 h-8 animate-spin text-[#870A5A]" />
//       </div>
//     );
//   }

//   if (!academicYear) {
//     return (
//       <div className="space-y-6">
//         <h2 className="text-xl font-semibold text-[#333333]">
//           Academic Year Settings
//         </h2>
//         <div className="text-center py-12">
//           <Calendar className="w-16 h-16 mx-auto text-[#666666] mb-4" />
//           <p className="text-[#666666] mb-4">No active academic year found</p>
//           <Button
//             onClick={() => setShowYearDialog(true)}
//             className="bg-gradient-to-r from-[#870A5A] to-[#441154]"
//           >
//             <Plus className="w-4 h-4 mr-2" />
//             Create Academic Year
//           </Button>
//         </div>
//       </div>
//     );
//   }

//   return (
//     <div className="space-y-6">
//       <div className="flex items-center justify-between">
//         <h2 className="text-xl font-semibold text-[#333333]">
//           Academic Year Settings
//         </h2>
//         <Button
//           onClick={() => setShowYearDialog(true)}
//           variant="outline"
//           className="border-[#870A5A] text-[#870A5A] hover:bg-[#870A5A] hover:text-white"
//         >
//           <Plus className="w-4 h-4 mr-2" />
//           New Academic Year
//         </Button>
//       </div>

//       {/* Current Academic Year */}
//       <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
//         <div className="space-y-2">
//           <Label>Academic Year</Label>
//           <Input
//             value={academicYear.year_name}
//             disabled
//             className="bg-[#F5EFE7] border border-white/20"
//           />
//         </div>
//         <div className="space-y-2">
//           <Label>Status</Label>
//           <Input
//             value={academicYear.status}
//             disabled
//             className="bg-gray-50 border border-gray-200 capitalize"
//           />
//         </div>
//         <div className="space-y-2">
//           <Label>Start Date</Label>
//           <Input
//             type="date"
//             value={academicYear.start_date}
//             disabled
//             className="bg-[#F5EFE7] border border-white/20"
//           />
//         </div>
//         <div className="space-y-2">
//           <Label>End Date</Label>
//           <Input
//             type="date"
//             value={academicYear.end_date}
//             disabled
//             className="bg-[#F5EFE7] border border-white/20"
//           />
//         </div>
//       </div>

//       <Separator />

//       {/* Term Breaks */}
//       <div>
//         <div className="flex items-center justify-between mb-4">
//           <h3 className="text-lg font-semibold text-[#333333]">
//             Term/Semester Breaks
//           </h3>
//           <Button
//             onClick={handleAddBreak}
//             variant="outline"
//             size="sm"
//             className="border-[#870A5A] text-[#870A5A] hover:bg-[#870A5A] hover:text-white"
//           >
//             <Plus className="w-4 h-4 mr-2" />
//             Add Break
//           </Button>
//         </div>

//         <div className="space-y-3">
//           {academicYear.breaks && academicYear.breaks.length > 0 ? (
//             academicYear.breaks.map((breakItem) => (
//               <div
//                 key={breakItem.id}
//                 className="p-4 bg-white border border-gray-200 rounded-lg shadow-sm flex items-center justify-between hover:bg-gray-50 transition-colors"
//               >
//                 <div>
//                   <p className="text-[#333333] font-semibold">
//                     {breakItem.break_name}
//                   </p>
//                   <p className="text-sm text-[#666666]">
//                     {formatDate(breakItem.start_date)} - {formatDate(breakItem.end_date)}
//                   </p>
//                   {breakItem.description && (
//                     <p className="text-xs text-[#666666] mt-1">
//                       {breakItem.description}
//                     </p>
//                   )}
//                 </div>
//                 <div className="flex gap-2">
//                   <Button
//                     variant="ghost"
//                     size="sm"
//                     onClick={() => handleEditBreak(breakItem)}
//                     className="text-[#870A5A] hover:bg-[#870A5A]/10"
//                   >
//                     <Edit2 className="w-4 h-4" />
//                   </Button>
//                   <Button
//                     variant="ghost"
//                     size="sm"
//                     onClick={() => handleDeleteBreak(breakItem.id)}
//                     className="text-red-600 hover:bg-red-50"
//                   >
//                     <Trash2 className="w-4 h-4" />
//                   </Button>
//                 </div>
//               </div>
//             ))
//           ) : (
//             <div className="text-center py-8 text-[#666666]">
//               No breaks added yet
//             </div>
//           )}
//         </div>
//       </div>

//       {/* Add/Edit Break Dialog */}
//       <Dialog open={showBreakDialog} onOpenChange={setShowBreakDialog}>
//         <DialogContent className="bg-white border-gray-200 shadow-xl">
//           <DialogHeader>
//             <DialogTitle>
//               {editingBreak ? "Edit" : "Add"} Term Break
//             </DialogTitle>
//             <DialogDescription>
//               {editingBreak
//                 ? "Update the term break details"
//                 : "Add a new term or semester break"}
//             </DialogDescription>
//           </DialogHeader>
//           <div className="space-y-4 py-4">
//             <div className="space-y-2">
//               <Label>Break Name *</Label>
//               <Input
//                 value={breakFormData.break_name}
//                 onChange={(e) =>
//                   setBreakFormData({ ...breakFormData, break_name: e.target.value })
//                 }
//                 placeholder="e.g., Winter Break, Ramadan Break"
//               />
//             </div>
//             <div className="grid grid-cols-2 gap-4">
//               <div className="space-y-2">
//                 <Label>Start Date *</Label>
//                 <Input
//                   type="date"
//                   value={breakFormData.start_date}
//                   onChange={(e) =>
//                     setBreakFormData({
//                       ...breakFormData,
//                       start_date: e.target.value,
//                     })
//                   }
//                 />
//               </div>
//               <div className="space-y-2">
//                 <Label>End Date *</Label>
//                 <Input
//                   type="date"
//                   value={breakFormData.end_date}
//                   onChange={(e) =>
//                     setBreakFormData({ ...breakFormData, end_date: e.target.value })
//                   }
//                 />
//               </div>
//             </div>
//             <div className="space-y-2">
//               <Label>Description</Label>
//               <Input
//                 value={breakFormData.description}
//                 onChange={(e) =>
//                   setBreakFormData({
//                     ...breakFormData,
//                     description: e.target.value,
//                   })
//                 }
//                 placeholder="Optional description"
//               />
//             </div>
//           </div>
//           <DialogFooter>
//             <Button
//               variant="outline"
//               onClick={() => setShowBreakDialog(false)}
//             >
//               Cancel
//             </Button>
//             <Button
//               onClick={handleSaveBreak}
//               disabled={createBreak.isPending || updateBreak.isPending}
//               className="bg-gradient-to-r from-[#870A5A] to-[#441154]"
//             >
//               {createBreak.isPending || updateBreak.isPending ? (
//                 <>
//                   <Loader2 className="w-4 h-4 mr-2 animate-spin" />
//                   Saving...
//                 </>
//               ) : (
//                 <>
//                   <Save className="w-4 h-4 mr-2" />
//                   Save
//                 </>
//               )}
//             </Button>
//           </DialogFooter>
//         </DialogContent>
//       </Dialog>

//       {/* Delete Confirmation Dialog */}
//       <Dialog open={showDeleteDialog} onOpenChange={setShowDeleteDialog}>
//         <DialogContent className="bg-white border-gray-200 shadow-xl">
//           <DialogHeader>
//             <DialogTitle>Confirm Delete</DialogTitle>
//             <DialogDescription>
//               Are you sure you want to delete this term break? This action cannot
//               be undone.
//             </DialogDescription>
//           </DialogHeader>
//           <DialogFooter>
//             <Button
//               variant="outline"
//               onClick={() => {
//                 setShowDeleteDialog(false);
//                 setDeletingBreakId(null);
//               }}
//             >
//               Cancel
//             </Button>
//             <Button
//               onClick={confirmDelete}
//               disabled={deleteBreak.isPending}
//               className="bg-red-600 hover:bg-red-700"
//             >
//               {deleteBreak.isPending ? (
//                 <>
//                   <Loader2 className="w-4 h-4 mr-2 animate-spin" />
//                   Deleting...
//                 </>
//               ) : (
//                 "Delete"
//               )}
//             </Button>
//           </DialogFooter>
//         </DialogContent>
//       </Dialog>

//       {/* Create Academic Year Dialog */}
//       <Dialog open={showYearDialog} onOpenChange={setShowYearDialog}>
//         <DialogContent className="bg-white border-gray-200 shadow-xl">
//           <DialogHeader>
//             <DialogTitle>Create Academic Year</DialogTitle>
//             <DialogDescription>
//               Set up a new academic year for your institution
//             </DialogDescription>
//           </DialogHeader>
//           <div className="space-y-4 py-4">
//             <div className="space-y-2">
//               <Label>Year Name *</Label>
//               <Input
//                 value={yearFormData.year_name}
//                 onChange={(e) =>
//                   setYearFormData({ ...yearFormData, year_name: e.target.value })
//                 }
//                 placeholder="e.g., 2025-2026"
//               />
//             </div>
//             <div className="grid grid-cols-2 gap-4">
//               <div className="space-y-2">
//                 <Label>Start Date *</Label>
//                 <Input
//                   type="date"
//                   value={yearFormData.start_date}
//                   onChange={(e) =>
//                     setYearFormData({
//                       ...yearFormData,
//                       start_date: e.target.value,
//                     })
//                   }
//                 />
//               </div>
//               <div className="space-y-2">
//                 <Label>End Date *</Label>
//                 <Input
//                   type="date"
//                   value={yearFormData.end_date}
//                   onChange={(e) =>
//                     setYearFormData({ ...yearFormData, end_date: e.target.value })
//                   }
//                 />
//               </div>
//             </div>
//           </div>
//           <DialogFooter>
//             <Button
//               variant="outline"
//               onClick={() => setShowYearDialog(false)}
//             >
//               Cancel
//             </Button>
//             <Button
//               onClick={handleCreateYear}
//               disabled={createYear.isPending}
//               className="bg-gradient-to-r from-[#870A5A] to-[#441154]"
//             >
//               {createYear.isPending ? (
//                 <>
//                   <Loader2 className="w-4 h-4 mr-2 animate-spin" />
//                   Creating...
//                 </>
//               ) : (
//                 "Create Year"
//               )}
//             </Button>
//           </DialogFooter>
//         </DialogContent>
//       </Dialog>
//     </div>
//   );
// }

import { Save, Plus, Edit2, Trash2, Loader2, Calendar } from "lucide-react";
import { useState } from "react";
import { Button } from "../../../components/ui/button";
import { Input } from "../../../components/ui/input";
import { Label } from "../../../components/ui/label";
import { Separator } from "../../../components/ui/separator";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "../../../components/ui/dialog";
import {
  useAcademicYear,
  useCreateTermBreak,
  useUpdateTermBreak,
  useDeleteTermBreak,
  useCreateAcademicYear,
} from "../../../hooks/useSettings";

// Simple date formatter
const formatDate = (dateString: string) => {
  const date = new Date(dateString);
  return date.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric'
  });
};

export default function AcademicYearTab() {
  const { data: academicYear, isLoading } = useAcademicYear();
  const createBreak = useCreateTermBreak();
  const updateBreak = useUpdateTermBreak();
  const deleteBreak = useDeleteTermBreak();
  const createYear = useCreateAcademicYear();

  const [showBreakDialog, setShowBreakDialog] = useState(false);
  const [showYearDialog, setShowYearDialog] = useState(false);
  const [showDeleteDialog, setShowDeleteDialog] = useState(false);
  const [editingBreak, setEditingBreak] = useState<string | null>(null);
  const [deletingBreakId, setDeletingBreakId] = useState<string | null>(null);

  const [breakFormData, setBreakFormData] = useState({
    break_name: "",
    start_date: "",
    end_date: "",
    description: "",
  });

  const [yearFormData, setYearFormData] = useState({
    year_name: "",
    start_date: "",
    end_date: "",
  });

  const handleAddBreak = () => {
    setEditingBreak(null);
    setBreakFormData({
      break_name: "",
      start_date: "",
      end_date: "",
      description: "",
    });
    setShowBreakDialog(true);
  };

  const handleEditBreak = (breakData: any) => {
    setEditingBreak(breakData.id);
    setBreakFormData({
      break_name: breakData.break_name,
      start_date: breakData.start_date,
      end_date: breakData.end_date,
      description: breakData.description || "",
    });
    setShowBreakDialog(true);
  };

  const handleSaveBreak = () => {
    if (!breakFormData.break_name || !breakFormData.start_date || !breakFormData.end_date) {
      alert("Please fill in all required fields");
      return;
    }

    if (editingBreak) {
      updateBreak.mutate(
        {
          breakId: editingBreak,
          updates: {
            break_name: breakFormData.break_name,
            start_date: breakFormData.start_date,
            end_date: breakFormData.end_date,
            description: breakFormData.description,
            academic_year_id: academicYear?.id || "",
          },
        },
        {
          onSuccess: () => {
            setShowBreakDialog(false);
            setEditingBreak(null);
          },
        }
      );
    } else {
      if (!academicYear?.id) return;
      createBreak.mutate(
        {
          academic_year_id: academicYear.id,
          break_name: breakFormData.break_name,
          start_date: breakFormData.start_date,
          end_date: breakFormData.end_date,
          description: breakFormData.description,
        },
        {
          onSuccess: () => {
            setShowBreakDialog(false);
          },
        }
      );
    }
  };

  const handleDeleteBreak = (breakId: string) => {
    setDeletingBreakId(breakId);
    setShowDeleteDialog(true);
  };

  const confirmDelete = () => {
    if (deletingBreakId) {
      deleteBreak.mutate(deletingBreakId, {
        onSuccess: () => {
          setShowDeleteDialog(false);
          setDeletingBreakId(null);
        },
      });
    }
  };

  const handleCreateYear = () => {
    if (!yearFormData.year_name || !yearFormData.start_date || !yearFormData.end_date) {
      alert("Please fill in all fields");
      return;
    }

    createYear.mutate(
      {
        yearName: yearFormData.year_name,
        startDate: yearFormData.start_date,
        endDate: yearFormData.end_date,
      },
      {
        onSuccess: () => {
          setShowYearDialog(false);
          setYearFormData({
            year_name: "",
            start_date: "",
            end_date: "",
          });
        },
      }
    );
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center p-12">
        <Loader2 className="w-8 h-8 animate-spin text-[#00843D]" />
      </div>
    );
  }

  if (!academicYear) {
    return (
      <div className="space-y-6">
        <h2 className="text-xl font-semibold text-[#333333]">
          Academic Year Settings
        </h2>
        <div className="text-center py-12">
          <Calendar className="w-16 h-16 mx-auto text-[#666666] mb-4" />
          <p className="text-[#666666] mb-4">No active academic year found</p>
          <Button
            onClick={() => setShowYearDialog(true)}
            className="bg-gradient-to-r from-[#00843D] to-[#00662F] hover:from-[#00662F] hover:to-[#00843D] text-white shadow-lg"
          >
            <Plus className="w-4 h-4 mr-2" />
            Create Academic Year
          </Button>
        </div>

        {/* Create Academic Year Dialog - No academic year exists */}
        {showYearDialog && (
          <Dialog open={showYearDialog} onOpenChange={setShowYearDialog}>
            <DialogContent className="bg-white/90">
              <DialogHeader>
                <DialogTitle>Create Academic Year</DialogTitle>
                <DialogDescription>
                  Set up a new academic year for your institution
                </DialogDescription>
              </DialogHeader>
              <div className="space-y-4 py-4">
                <div className="space-y-2">
                  <Label>Year Name *</Label>
                  <Input
                    value={yearFormData.year_name}
                    onChange={(e) =>
                      setYearFormData({ ...yearFormData, year_name: e.target.value })
                    }
                    placeholder="e.g., 2025-2026"
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label>Start Date *</Label>
                    <Input
                      type="date"
                      value={yearFormData.start_date}
                      onChange={(e) =>
                        setYearFormData({
                          ...yearFormData,
                          start_date: e.target.value,
                        })
                      }
                    />
                  </div>
                  <div className="space-y-2">
                    <Label>End Date *</Label>
                    <Input
                      type="date"
                      value={yearFormData.end_date}
                      onChange={(e) =>
                        setYearFormData({ ...yearFormData, end_date: e.target.value })
                      }
                    />
                  </div>
                </div>
              </div>
              <DialogFooter>
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => setShowYearDialog(false)}
                >
                  Cancel
                </Button>
                <Button
                  type="button"
                  onClick={handleCreateYear}
                  disabled={createYear.isPending}
                  className="bg-gradient-to-r from-[#00843D] to-[#00662F] hover:from-[#00662F] hover:to-[#00843D] text-white shadow-lg"
                >
                  {createYear.isPending ? (
                    <>
                      <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                      Creating...
                    </>
                  ) : (
                    "Create Year"
                  )}
                </Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        )}
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-semibold text-[#333333]">
          Academic Year Settings
        </h2>
        <Button
          onClick={() => setShowYearDialog(true)}
          variant="outline"
          className="border-[#00843D] text-[#00843D] hover:bg-[#00843D] hover:text-white"
        >
          <Plus className="w-4 h-4 mr-2" />
          New Academic Year
        </Button>
      </div>

      {/* Current Academic Year */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="space-y-2">
          <Label>Academic Year</Label>
          <Input
            value={academicYear.year_name}
            disabled
            className="bg-gray-50 border border-gray-200"
          />
        </div>
        <div className="space-y-2">
          <Label>Status</Label>
          <Input
            value={academicYear.status}
            disabled
            className="bg-[#F5EFE7] border border-white/20 capitalize"
          />
        </div>
        <div className="space-y-2">
          <Label>Start Date</Label>
          <Input
            type="date"
            value={academicYear.start_date}
            disabled
            className="bg-gray-50 border border-gray-200"
          />
        </div>
        <div className="space-y-2">
          <Label>End Date</Label>
          <Input
            type="date"
            value={academicYear.end_date}
            disabled
            className="bg-gray-50 border border-gray-200"
          />
        </div>
      </div>

      <Separator />

      {/* Term Breaks */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-[#333333]">
            Term/Semester Breaks
          </h3>
          <Button
            onClick={handleAddBreak}
            variant="outline"
            size="sm"
            className="border-[#00843D] text-[#00843D] hover:bg-[#00843D] hover:text-white"
          >
            <Plus className="w-4 h-4 mr-2" />
            Add Break
          </Button>
        </div>

        <div className="space-y-3">
          {academicYear.breaks && academicYear.breaks.length > 0 ? (
            academicYear.breaks.map((breakItem) => (
              <div
                key={breakItem.id}
                className="p-4 bg-white/50 rounded-lg border border-white/20 shadow-inner flex items-center justify-between hover:bg-white/60 transition-colors"
              >
                <div>
                  <p className="text-[#333333] font-semibold">
                    {breakItem.break_name}
                  </p>
                  <p className="text-sm text-[#666666]">
                    {formatDate(breakItem.start_date)} - {formatDate(breakItem.end_date)}
                  </p>
                  {breakItem.description && (
                    <p className="text-xs text-[#666666] mt-1">
                      {breakItem.description}
                    </p>
                  )}
                </div>
                <div className="flex gap-2">
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => handleEditBreak(breakItem)}
                    className="text-[#00843D] hover:bg-[#00843D]/10"
                  >
                    <Edit2 className="w-4 h-4" />
                  </Button>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => handleDeleteBreak(breakItem.id)}
                    className="text-red-600 hover:bg-red-50"
                  >
                    <Trash2 className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            ))
          ) : (
            <div className="text-center py-8 text-[#666666]">
              No breaks added yet
            </div>
          )}
        </div>
      </div>

      {/* Add/Edit Break Dialog - Only render when open */}
      {showBreakDialog && (
        <Dialog open={showBreakDialog} onOpenChange={setShowBreakDialog}>
          <DialogContent className="bg-white/90">
            <DialogHeader>
              <DialogTitle>
                {editingBreak ? "Edit" : "Add"} Term Break
              </DialogTitle>
              <DialogDescription>
                {editingBreak
                  ? "Update the term break details"
                  : "Add a new term or semester break"}
              </DialogDescription>
            </DialogHeader>
            <div className="space-y-4 py-4">
              <div className="space-y-2">
                <Label>Break Name *</Label>
                <Input
                  value={breakFormData.break_name}
                  onChange={(e) =>
                    setBreakFormData({ ...breakFormData, break_name: e.target.value })
                  }
                  placeholder="e.g., Winter Break, Ramadan Break"
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>Start Date *</Label>
                  <Input
                    type="date"
                    value={breakFormData.start_date}
                    onChange={(e) =>
                      setBreakFormData({
                        ...breakFormData,
                        start_date: e.target.value,
                      })
                    }
                  />
                </div>
                <div className="space-y-2">
                  <Label>End Date *</Label>
                  <Input
                    type="date"
                    value={breakFormData.end_date}
                    onChange={(e) =>
                      setBreakFormData({ ...breakFormData, end_date: e.target.value })
                    }
                  />
                </div>
              </div>
              <div className="space-y-2">
                <Label>Description</Label>
                <Input
                  value={breakFormData.description}
                  onChange={(e) =>
                    setBreakFormData({
                      ...breakFormData,
                      description: e.target.value,
                    })
                  }
                  placeholder="Optional description"
                />
              </div>
            </div>
            <DialogFooter>
              <Button
                type="button"
                variant="outline"
                onClick={() => setShowBreakDialog(false)}
              >
                Cancel
              </Button>
              <Button
                type="button"
                onClick={handleSaveBreak}
                disabled={createBreak.isPending || updateBreak.isPending}
                className="bg-gradient-to-r from-[#00843D] to-[#00662F] hover:from-[#00662F] hover:to-[#00843D] text-white shadow-lg"
              >
                {createBreak.isPending || updateBreak.isPending ? (
                  <>
                    <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                    Saving...
                  </>
                ) : (
                  <>
                    <Save className="w-4 h-4 mr-2" />
                    Save
                  </>
                )}
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      )}

      {/* Delete Confirmation Dialog - Only render when open */}
      {showDeleteDialog && (
        <Dialog open={showDeleteDialog} onOpenChange={setShowDeleteDialog}>
          <DialogContent className="bg-white/90">
            <DialogHeader>
              <DialogTitle>Confirm Delete</DialogTitle>
              <DialogDescription>
                Are you sure you want to delete this term break? This action cannot
                be undone.
              </DialogDescription>
            </DialogHeader>
            <DialogFooter>
              <Button
                type="button"
                variant="outline"
                onClick={() => {
                  setShowDeleteDialog(false);
                  setDeletingBreakId(null);
                }}
              >
                Cancel
              </Button>
              <Button
                type="button"
                onClick={confirmDelete}
                disabled={deleteBreak.isPending}
                className="bg-red-600 hover:bg-red-700"
              >
                {deleteBreak.isPending ? (
                  <>
                    <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                    Deleting...
                  </>
                ) : (
                  "Delete"
                )}
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      )}

      {/* Create Academic Year Dialog - Only render when open */}
      {showYearDialog && (
        <Dialog open={showYearDialog} onOpenChange={setShowYearDialog}>
          <DialogContent className="bg-white/90">
            <DialogHeader>
              <DialogTitle>Create Academic Year</DialogTitle>
              <DialogDescription>
                Set up a new academic year for your institution
              </DialogDescription>
            </DialogHeader>
            <div className="space-y-4 py-4">
              <div className="space-y-2">
                <Label>Year Name *</Label>
                <Input
                  value={yearFormData.year_name}
                  onChange={(e) =>
                    setYearFormData({ ...yearFormData, year_name: e.target.value })
                  }
                  placeholder="e.g., 2025-2026"
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>Start Date *</Label>
                  <Input
                    type="date"
                    value={yearFormData.start_date}
                    onChange={(e) =>
                      setYearFormData({
                        ...yearFormData,
                        start_date: e.target.value,
                      })
                    }
                  />
                </div>
                <div className="space-y-2">
                  <Label>End Date *</Label>
                  <Input
                    type="date"
                    value={yearFormData.end_date}
                    onChange={(e) =>
                      setYearFormData({ ...yearFormData, end_date: e.target.value })
                    }
                  />
                </div>
              </div>
            </div>
            <DialogFooter>
              <Button
                type="button"
                variant="outline"
                onClick={() => setShowYearDialog(false)}
              >
                Cancel
              </Button>
              <Button
                type="button"
                onClick={handleCreateYear}
                disabled={createYear.isPending}
                className="bg-gradient-to-r from-[#870A5A] to-[#441154]"
              >
                {createYear.isPending ? (
                  <>
                    <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                    Creating...
                  </>
                ) : (
                  "Create Year"
                )}
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      )}
    </div>
  );
}
