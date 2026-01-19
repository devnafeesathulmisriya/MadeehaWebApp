import { CheckCircle, Users, BookOpen, FileText, Send, Download } from "lucide-react";
import { Button } from "../components/ui/button";
import { Card } from "../components/ui/card";
import { Badge } from "../components/ui/badge";
import { Textarea } from "../components/ui/textarea";
import { Link, useParams } from "react-router-dom";
import { Avatar, AvatarFallback } from "../components/ui/avatar";

export function EndClassSummary() {
  const { id } = useParams();

  const classDetails = {
    batchName: "Morning Quran Studies - Batch A",
    topic: "Tongue Letters (Al-Lisan)",
    module: "Module 3: Makharij",
    date: "November 16, 2025",
    duration: "1h 45m",
    startTime: "9:00 AM",
    endTime: "10:45 AM",
  };

  const attendance = {
    present: 28,
    absent: 3,
    late: 1,
    total: 32,
    percentage: 88,
  };

  const students = [
    { id: 1, name: "Fatima Ahmed", initials: "FA", status: "present" },
    { id: 2, name: "Ali Hassan", initials: "AH", status: "present" },
    { id: 3, name: "Sarah Ali", initials: "SA", status: "present" },
    { id: 4, name: "Ahmed Khan", initials: "AK", status: "absent" },
    { id: 5, name: "Maryam Yusuf", initials: "MY", status: "present" },
    { id: 6, name: "Omar Abdullah", initials: "OA", status: "late" },
  ];

  const homework = {
    title: "Practice Tongue Letters Pronunciation",
    description: "Practice pronouncing letters ن، ل، ر correctly. Record yourself reciting Surah Al-Fatiha and submit.",
    dueDate: "November 20, 2025",
    assignedTo: "All students (32)",
  };

  return (
    <div className="min-h-screen bg-transparent p-6">
      <div className="max-w-5xl mx-auto space-y-6">
        {/* Success Header */}
        <Card className="p-8 bg-gradient-to-br from-[#00843D] to-[#00662F] text-white text-center rounded-2xl shadow-lg border border-white/20">
          <div className="flex justify-center mb-4">
            <div className="w-20 h-20 bg-white/20 rounded-full flex items-center justify-center">
              <CheckCircle className="w-12 h-12" />
            </div>
          </div>
          <h1 className="text-3xl mb-2">Class Completed Successfully!</h1>
          <p className="text-white/90">Great session today. Review the summary below before publishing.</p>
        </Card>

        {/* Class Details */}
        <Card className="p-6 bg-white/40 backdrop-blur-xl border border-white/20 rounded-2xl shadow-md">
          <h2 className="text-2xl text-[#333333] mb-4">Class Details</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <p className="text-sm text-[#666666] mb-1">Batch</p>
              <p className="text-lg text-[#333333]">{classDetails.batchName}</p>
            </div>
            <div>
              <p className="text-sm text-[#666666] mb-1">Date & Duration</p>
              <p className="text-lg text-[#333333]">{classDetails.date} • {classDetails.duration}</p>
            </div>
            <div>
              <p className="text-sm text-[#666666] mb-1">Topic Covered</p>
              <p className="text-lg text-[#333333]">{classDetails.topic}</p>
            </div>
            <div>
              <p className="text-sm text-[#666666] mb-1">Module</p>
              <p className="text-lg text-[#333333]">{classDetails.module}</p>
            </div>
          </div>
        </Card>

        {/* Attendance Summary */}
        <Card className="p-6 bg-white/40 backdrop-blur-xl border border-white/20 rounded-2xl shadow-md">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl text-[#333333]">Attendance Summary</h2>
            <Badge className="bg-green-100 text-green-700 text-lg px-4 py-2">
              {attendance.percentage}%
            </Badge>
          </div>
          <div className="grid grid-cols-4 gap-4 mb-6">
            <div className="p-4 bg-white/50 backdrop-blur-sm rounded-lg shadow-inner text-center border border-white/20">
              <p className="text-3xl text-green-600 mb-1">{attendance.present}</p>
              <p className="text-sm text-[#666666]">Present</p>
            </div>
            <div className="p-4 bg-white/50 backdrop-blur-sm rounded-lg shadow-inner text-center border border-white/20">
              <p className="text-3xl text-red-600 mb-1">{attendance.absent}</p>
              <p className="text-sm text-[#666666]">Absent</p>
            </div>
            <div className="p-4 bg-white/50 backdrop-blur-sm rounded-lg shadow-inner text-center border border-white/20">
              <p className="text-3xl text-yellow-600 mb-1">{attendance.late}</p>
              <p className="text-sm text-[#666666]">Late</p>
            </div>
            <div className="p-4 bg-white/50 backdrop-blur-sm rounded-lg shadow-inner text-center border border-white/20">
              <p className="text-3xl text-[#333333] mb-1">{attendance.total}</p>
              <p className="text-sm text-[#666666]">Total</p>
            </div>
          </div>
          <div className="space-y-2">
            <p className="text-sm text-[#666666] mb-2">Student List</p>
            <div className="grid grid-cols-2 gap-2">
              {students.map((student) => (
                <div key={student.id} className="flex items-center gap-2 p-2 bg-white/50 backdrop-blur-sm rounded-lg border border-white/20 shadow-inner">
                  <Avatar className="w-8 h-8 bg-gradient-to-br from-[#00843D] to-[#00662F]">
                    <AvatarFallback className="text-white text-xs">{student.initials}</AvatarFallback>
                  </Avatar>
                  <span className="text-sm text-[#333333] flex-1">{student.name}</span>
                  <Badge className={`text-xs ${student.status === "present" ? "bg-green-100 text-green-700" :
                      student.status === "late" ? "bg-yellow-100 text-yellow-700" :
                        "bg-red-100 text-red-700"
                    }`}>
                    {student.status}
                  </Badge>
                </div>
              ))}
            </div>
          </div>
        </Card>

        {/* Homework Assigned */}
        <Card className="p-6 bg-white/40 backdrop-blur-xl border border-white/20 rounded-2xl shadow-md">
          <div className="flex items-center gap-2 mb-4">
            <BookOpen className="w-6 h-6 text-[#00843D]" />
            <h2 className="text-2xl text-[#333333]">Homework Assigned</h2>
          </div>
          <div className="p-4 bg-white/50 backdrop-blur-sm rounded-lg border border-white/20 shadow-inner">
            <h3 className="text-lg text-[#333333] mb-2">{homework.title}</h3>
            <p className="text-[#666666] mb-4">{homework.description}</p>
            <div className="flex items-center gap-6 text-sm text-[#666666]">
              <span>Due: {homework.dueDate}</span>
              <span>•</span>
              <span>{homework.assignedTo}</span>
            </div>
          </div>
        </Card>

        {/* Teacher Notes */}
        <Card className="p-6 bg-white/40 backdrop-blur-xl border border-white/20 rounded-2xl shadow-md">
          <div className="flex items-center gap-2 mb-4">
            <FileText className="w-6 h-6 text-[#00843D]" />
            <h2 className="text-2xl text-[#333333]">Teacher Notes</h2>
          </div>
          <Textarea
            placeholder="Add any additional notes or observations about today's class..."
            className="min-h-[150px] bg-white/50 backdrop-blur-sm border border-white/20 mb-4 rounded-lg shadow-inner"
            defaultValue="Students showed good understanding of tongue letter articulation. Need more practice on rolling the letter Ra. Fatima and Sarah demonstrated excellent pronunciation."
          />
        </Card>

        {/* Actions */}
        <div className="flex items-center justify-between gap-4">
          <Link to={`/batch/${id}`}>
            <Button variant="outline" className="border-white/20 bg-white/40 backdrop-blur-md hover:bg-white/70">
              Back to Batch
            </Button>
          </Link>
          <div className="flex gap-4">
            <Button variant="outline" className="border-white/20 bg-white/40 backdrop-blur-md hover:bg-white/70">
              <Download className="w-4 h-4 mr-2" />
              Download Summary
            </Button>
            <Button className="bg-gradient-to-r from-[#00843D] to-[#00662F] hover:from-[#00662F] hover:to-[#00843D] text-white px-8 shadow-lg">
              <Send className="w-4 h-4 mr-2" />
              Publish Summary
            </Button>
          </div>
        </div>

        {/* Post-Publish Info */}
        <Card className="p-4 bg-blue-50/70 border border-white/20 rounded-2xl shadow-md">
          <p className="text-sm text-blue-800">
            📧 Once published, the class summary will be sent to all students and saved to the batch history.
          </p>
        </Card>
      </div>
    </div>
  );
}
