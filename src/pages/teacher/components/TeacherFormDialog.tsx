// components/TeacherFormDialog.tsx

import { useEffect, useState } from "react";
import { useForm, ControllerRenderProps, FieldValues } from "react-hook-form";
import { X, Loader2 } from "lucide-react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '../../../components/ui/dialog';
import { Button } from "../../../components/ui/button";
import { Input } from "../../../components/ui/input";
import { Badge } from "../../../components/ui/badge";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "../../../components/ui/form";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../../../components//ui/select";
import { Teacher, TeacherFormData } from '../../../types/teacher';



interface TeacherFormDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  teacher?: Teacher | null;
  onSubmit: (data: TeacherFormData) => Promise<{ error: string | null }>;
}

export function TeacherFormDialog({
  open,
  onOpenChange,
  teacher,
  onSubmit,
}: TeacherFormDialogProps) {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [specializationInput, setSpecializationInput] = useState("");
  const [specializations, setSpecializations] = useState<string[]>([]);

  const form = useForm<TeacherFormData>({
    defaultValues: {
      name: "",
      role: "",
      email: "",
      phone: "",
      specializations: [],
      experience: "",
      availability: "Full-time",
    },
  });

  useEffect(() => {
    if (teacher) {
      form.reset({
        name: teacher.name,
        role: teacher.role,
        email: teacher.email,
        phone: teacher.phone,
        specializations: teacher.specializations,
        experience: teacher.experience,
        availability: teacher.availability,
      });
      setSpecializations(teacher.specializations);
    } else {
      form.reset({
        name: "",
        role: "",
        email: "",
        phone: "",
        specializations: [],
        experience: "",
        availability: "Full-time",
      });
      setSpecializations([]);
    }
  }, [teacher, form]);

  const handleAddSpecialization = () => {
    if (specializationInput.trim() && !specializations.includes(specializationInput.trim())) {
      const newSpecs = [...specializations, specializationInput.trim()];
      setSpecializations(newSpecs);
      form.setValue("specializations", newSpecs);
      setSpecializationInput("");
    }
  };

  const handleRemoveSpecialization = (spec: string) => {
    const newSpecs = specializations.filter((s) => s !== spec);
    setSpecializations(newSpecs);
    form.setValue("specializations", newSpecs);
  };

  const handleSubmit = async (data: TeacherFormData) => {
    setIsSubmitting(true);
    const result = await onSubmit({ ...data, specializations });
    setIsSubmitting(false);

    if (!result.error) {
      onOpenChange(false);
      form.reset();
      setSpecializations([]);
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto bg-white/95 backdrop-blur-xl border-white/20">
        <DialogHeader>
          <DialogTitle className="text-2xl font-bold text-[#333333]">
            {teacher ? "Edit Teacher" : "Add New Teacher"}
          </DialogTitle>
        </DialogHeader>

        <Form {...form}>
          <form onSubmit={form.handleSubmit(handleSubmit)} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <FormField
                control={form.control}
                name="name"
                rules={{ required: "Name is required" }}
                render={({ field }: { field: ControllerRenderProps<TeacherFormData, "name"> }) => (
                  <FormItem>
                    <FormLabel>Full Name</FormLabel>
                    <FormControl>
                      <Input
                        placeholder="Enter full name"
                        className="bg-white/60 border-white/30 focus:border-[#C2922E]"
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="role"
                rules={{ required: "Role is required" }}
                render={({ field }: { field: ControllerRenderProps<TeacherFormData, "role"> }) => (
                  <FormItem>
                    <FormLabel>Role/Title</FormLabel>
                    <FormControl>
                      <Input
                        placeholder="e.g., Quran Teacher"
                        className="bg-white/60 border-white/30 focus:border-[#C2922E]"
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <FormField
                control={form.control}
                name="email"
                rules={{
                  required: "Email is required",
                  pattern: {
                    value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                    message: "Invalid email address",
                  },
                }}
                render={({ field }: { field: ControllerRenderProps<TeacherFormData, "email"> }) => (
                  <FormItem>
                    <FormLabel>Email</FormLabel>
                    <FormControl>
                      <Input
                        type="email"
                        placeholder="email@academy.com"
                        className="bg-white/60 border-white/30 focus:border-[#C2922E]"
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="phone"
                rules={{ required: "Phone is required" }}
                render={({ field }: { field: ControllerRenderProps<TeacherFormData, "phone"> }) => (
                  <FormItem>
                    <FormLabel>Phone</FormLabel>
                    <FormControl>
                      <Input
                        type="tel"
                        placeholder="+1 (555) 123-4567"
                        className="bg-white/60 border-white/30 focus:border-[#C2922E]"
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <FormField
                control={form.control}
                name="experience"
                rules={{ required: "Experience is required" }}
                render={({ field }: { field: ControllerRenderProps<TeacherFormData, "experience"> }) => (
                  <FormItem>
                    <FormLabel>Experience</FormLabel>
                    <FormControl>
                      <Input
                        placeholder="e.g., 10 years"
                        className="bg-white/60 border-white/30 focus:border-[#C2922E]"
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="availability"
                rules={{ required: "Availability is required" }}
                render={({ field }: { field: ControllerRenderProps<TeacherFormData, "availability"> }) => (
                  <FormItem>
                    <FormLabel>Availability</FormLabel>
                    <Select onValueChange={field.onChange} value={field.value}>
                      <FormControl>
                        <SelectTrigger className="bg-white/60 border-white/30 focus:border-[#C2922E]">
                          <SelectValue placeholder="Select availability" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        <SelectItem value="Full-time">Full-time</SelectItem>
                        <SelectItem value="Part-time">Part-time</SelectItem>
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>

            <FormItem>
              <FormLabel>Specializations</FormLabel>
              <div className="flex gap-2">
                <Input
                  placeholder="Add specialization"
                  value={specializationInput}
                  onChange={(e) => setSpecializationInput(e.target.value)}
                  onKeyPress={(e) => {
                    if (e.key === "Enter") {
                      e.preventDefault();
                      handleAddSpecialization();
                    }
                  }}
                  className="bg-white/60 border-white/30 focus:border-[#C2922E]"
                />
                <Button
                  type="button"
                  onClick={handleAddSpecialization}
                  variant="outline"
                  className="bg-white/40 border-white/30"
                >
                  Add
                </Button>
              </div>
              <div className="flex flex-wrap gap-2 mt-2">
                {specializations.map((spec) => (
                  <Badge
                    key={spec}
                    className="bg-[#C2922E]/10 text-[#C2922E] hover:bg-[#C2922E]/20"
                  >
                    {spec}
                    <button
                      type="button"
                      onClick={() => handleRemoveSpecialization(spec)}
                      className="ml-2 hover:text-red-600"
                    >
                      <X className="w-3 h-3" />
                    </button>
                  </Badge>
                ))}
              </div>
            </FormItem>

            <div className="flex justify-end gap-3 pt-4">
              <Button
                type="button"
                variant="outline"
                onClick={() => onOpenChange(false)}
                disabled={isSubmitting}
                className="bg-white/40 border-white/30"
              >
                Cancel
              </Button>
              <Button
                type="submit"
                disabled={isSubmitting}
                className="bg-gradient-to-r from-[#00843D] to-[#00662F] hover:from-[#00662F] hover:to-[#00843D] text-white"
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                    Saving...
                  </>
                ) : (
                  <>{teacher ? "Update Teacher" : "Add Teacher"}</>
                )}
              </Button>
            </div>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
}