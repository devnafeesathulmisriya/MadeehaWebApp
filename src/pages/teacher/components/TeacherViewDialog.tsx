// components/TeacherViewDialog.tsx

import { Mail, Phone, BookOpen, Users, Star, Clock, Award } from "lucide-react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "../../../components/ui/dialog";
import { Badge } from "../../../components/ui/badge";
import { Avatar, AvatarFallback } from "../../../components/ui/avatar";
import { Teacher } from "../../../types/teacher";

interface TeacherViewDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  teacher: Teacher | null;
}

export function TeacherViewDialog({
  open,
  onOpenChange,
  teacher,
}: TeacherViewDialogProps) {
  if (!teacher) return null;

  const getInitials = (name: string) => {
    return name
      .split(" ")
      .map((n) => n[0])
      .join("")
      .toUpperCase()
      .slice(0, 2);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl bg-white/95 backdrop-blur-xl border-white/20">
        <DialogHeader>
          <DialogTitle className="text-2xl font-bold text-[#333333]">
            Teacher Profile
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-6">
          {/* Header Section */}
          <div className="flex items-start gap-4 pb-6 border-b border-gray-200">
            <Avatar className="w-20 h-20 bg-gradient-to-br from-[#00843D] to-[#00662F] shadow-lg">
              <AvatarFallback className="text-white text-2xl">
                {getInitials(teacher.name)}
              </AvatarFallback>
            </Avatar>
            <div className="flex-1">
              <h3 className="text-2xl font-semibold text-[#333333] mb-1">
                {teacher.name}
              </h3>
              <p className="text-lg text-[#666666] mb-3">{teacher.role}</p>
              <div className="flex items-center gap-2">
                <div className="flex items-center gap-1">
                  <Star className="w-5 h-5 text-yellow-400 fill-yellow-400" />
                  <span className="text-lg font-semibold text-[#333333]">
                    {teacher.rating}
                  </span>
                </div>
                <Badge
                  className={`${teacher.availability === "Full-time"
                    ? "bg-[#00843D]/10 text-[#00843D]"
                    : "bg-[#204B62]/10 text-[#204B62]"
                    }`}
                >
                  {teacher.availability}
                </Badge>
              </div>
            </div>
          </div>

          {/* Contact Information */}
          <div className="space-y-3">
            <h4 className="text-sm font-semibold text-[#333333] uppercase tracking-wider">
              Contact Information
            </h4>
            <div className="space-y-2">
              <div className="flex items-center gap-3 text-[#666666]">
                <Mail className="w-5 h-5 text-[#C2922E]" />
                <span>{teacher.email}</span>
              </div>
              <div className="flex items-center gap-3 text-[#666666]">
                <Phone className="w-5 h-5 text-[#C2922E]" />
                <span>{teacher.phone}</span>
              </div>
            </div>
          </div>

          {/* Statistics */}
          <div className="grid grid-cols-3 gap-4">
            <div className="bg-gradient-to-br from-[#00843D]/10 to-[#00662F]/10 p-4 rounded-lg">
              <div className="flex items-center gap-2 mb-2">
                <BookOpen className="w-5 h-5 text-[#00843D]" />
                <span className="text-sm text-[#666666]">Courses</span>
              </div>
              <p className="text-2xl font-bold text-[#333333]">{teacher.courses}</p>
            </div>
            <div className="bg-gradient-to-br from-[#7E0B0B]/10 to-[#5e0808]/10 p-4 rounded-lg">
              <div className="flex items-center gap-2 mb-2">
                <Users className="w-5 h-5 text-[#7E0B0B]" />
                <span className="text-sm text-[#666666]">Students</span>
              </div>
              <p className="text-2xl font-bold text-[#333333]">{teacher.students}</p>
            </div>
            <div className="bg-gradient-to-br from-[#C2922E]/10 to-[#a07621]/10 p-4 rounded-lg">
              <div className="flex items-center gap-2 mb-2">
                <Star className="w-5 h-5 text-[#C2922E]" />
                <span className="text-sm text-[#666666]">Rating</span>
              </div>
              <p className="text-2xl font-bold text-[#333333]">{teacher.rating}</p>
            </div>
          </div>

          {/* Experience & Specializations */}
          <div className="space-y-4">
            <div>
              <div className="flex items-center gap-2 mb-2">
                <Clock className="w-5 h-5 text-[#004F24]" />
                <h4 className="text-sm font-semibold text-[#333333] uppercase tracking-wider">
                  Experience
                </h4>
              </div>
              <p className="text-[#666666] ml-7">{teacher.experience}</p>
            </div>

            <div>
              <div className="flex items-center gap-2 mb-3">
                <Award className="w-5 h-5 text-[#004F24]" />
                <h4 className="text-sm font-semibold text-[#333333] uppercase tracking-wider">
                  Specializations
                </h4>
              </div>
              <div className="flex flex-wrap gap-2 ml-7">
                {teacher.specializations.map((spec, idx) => (
                  <Badge
                    key={idx}
                    className="bg-gradient-to-r from-[#00843D]/10 to-[#00662F]/10 text-[#00843D] border border-[#00843D]/20"
                  >
                    {spec}
                  </Badge>
                ))}
              </div>
            </div>
          </div>

          {/* Timestamps */}
          <div className="pt-4 border-t border-gray-200">
            <div className="grid grid-cols-2 gap-4 text-sm text-[#666666]">
              <div>
                <span className="font-medium">Joined:</span>{" "}
                {new Date(teacher.created_at).toLocaleDateString()}
              </div>
              <div>
                <span className="font-medium">Last Updated:</span>{" "}
                {new Date(teacher.updated_at).toLocaleDateString()}
              </div>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}