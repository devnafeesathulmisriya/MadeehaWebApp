import { Plus, Users, Calendar, Clock, BookOpen, MoreVertical } from "lucide-react";
import { Button } from "../components/ui/button";
import { Card } from "../components/ui/card";
import { Badge } from "../components/ui/badge";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "../components/ui/dropdown-menu";

const batches = [
  {
    id: 1,
    name: "Morning Quran Studies - Batch A",
    schedule: "Mon, Wed, Fri • 9:00 AM - 11:00 AM",
    startDate: "Jan 15, 2024",
    endDate: "Jun 15, 2024",
    students: 32,
    capacity: 35,
    teacher: "Sheikh Ahmad Al-Mansour",
    courses: ["Quran Recitation", "Tajweed Basics"],
    status: "active",
    attendance: 94,
  },
  {
    id: 2,
    name: "Evening Arabic Language - Batch B",
    schedule: "Tue, Thu • 6:00 PM - 8:00 PM",
    startDate: "Feb 1, 2024",
    endDate: "Jul 30, 2024",
    students: 28,
    capacity: 30,
    teacher: "Ustadh Yusuf Ibrahim",
    courses: ["Arabic Level 1", "Arabic Level 2"],
    status: "active",
    attendance: 88,
  },
  {
    id: 3,
    name: "Weekend Islamic Studies - Batch C",
    schedule: "Sat, Sun • 10:00 AM - 12:00 PM",
    startDate: "Mar 5, 2024",
    endDate: "Aug 25, 2024",
    students: 45,
    capacity: 50,
    teacher: "Dr. Aisha Rahman",
    courses: ["Islamic History", "Islamic Ethics"],
    status: "active",
    attendance: 91,
  },
  {
    id: 4,
    name: "Hifz Program - Advanced Batch",
    schedule: "Daily • 7:00 AM - 9:00 AM",
    startDate: "Jan 10, 2024",
    endDate: "Dec 30, 2024",
    students: 18,
    capacity: 20,
    teacher: "Qari Abdullah",
    courses: ["Quran Memorization"],
    status: "active",
    attendance: 97,
  },
  {
    id: 5,
    name: "Fiqh & Jurisprudence - Evening Batch",
    schedule: "Wed • 7:00 PM - 9:00 PM",
    startDate: "Apr 1, 2024",
    endDate: "Sep 15, 2024",
    students: 0,
    capacity: 25,
    teacher: "Sheikh Omar Hassan",
    courses: ["Fiqh Basics", "Islamic Law"],
    status: "upcoming",
    attendance: 0,
  },
];

export function Batches() {
  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl text-[#333333] mb-2">Batches Management</h1>
          <p className="text-[#666666]">Organize and manage student batches</p>
        </div>
        <Button className="bg-[#870A5A] hover:bg-[#870A5A]/90 text-white">
          <Plus className="w-4 h-4 mr-2" />
          Create New Batch
        </Button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="p-4 bg-white">
          <p className="text-sm text-[#666666]">Total Batches</p>
          <p className="text-2xl text-[#333333] mt-1">24</p>
        </Card>
        <Card className="p-4 bg-white">
          <p className="text-sm text-[#666666]">Active Batches</p>
          <p className="text-2xl text-[#333333] mt-1">18</p>
        </Card>
        <Card className="p-4 bg-white">
          <p className="text-sm text-[#666666]">Total Students</p>
          <p className="text-2xl text-[#333333] mt-1">542</p>
        </Card>
        <Card className="p-4 bg-white">
          <p className="text-sm text-[#666666]">Avg Attendance</p>
          <p className="text-2xl text-[#333333] mt-1">92%</p>
        </Card>
      </div>

      {/* Batches List */}
      <div className="space-y-4">
        {batches.map((batch) => (
          <Card key={batch.id} className="p-6 bg-white hover:shadow-lg transition-shadow">
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-start gap-4 flex-1">
                <div className="w-12 h-12 bg-gradient-to-br from-[#870A5A] to-[#441154] rounded-lg flex items-center justify-center">
                  <Users className="w-6 h-6 text-white" />
                </div>
                <div className="flex-1">
                  <div className="flex items-start justify-between mb-2">
                    <div>
                      <h3 className="text-lg text-[#333333] mb-1">{batch.name}</h3>
                      <div className="flex items-center gap-2 text-sm text-[#666666]">
                        <Clock className="w-4 h-4" />
                        {batch.schedule}
                      </div>
                    </div>
                    <Badge className={`${
                      batch.status === "active" ? "bg-green-100 text-green-700" :
                      batch.status === "upcoming" ? "bg-blue-100 text-blue-700" :
                      "bg-gray-100 text-gray-700"
                    }`}>
                      {batch.status}
                    </Badge>
                  </div>
                </div>
              </div>
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" size="icon">
                    <MoreVertical className="w-4 h-4" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end">
                  <DropdownMenuItem>View Details</DropdownMenuItem>
                  <DropdownMenuItem>Edit Batch</DropdownMenuItem>
                  <DropdownMenuItem>Manage Students</DropdownMenuItem>
                  <DropdownMenuItem>View Timetable</DropdownMenuItem>
                  <DropdownMenuItem className="text-red-600">Delete Batch</DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-4">
              <div className="flex items-center gap-2 text-sm">
                <Calendar className="w-4 h-4 text-[#204B62]" />
                <div>
                  <p className="text-[#666666]">Start Date</p>
                  <p className="text-[#333333]">{batch.startDate}</p>
                </div>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <Calendar className="w-4 h-4 text-[#204B62]" />
                <div>
                  <p className="text-[#666666]">End Date</p>
                  <p className="text-[#333333]">{batch.endDate}</p>
                </div>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <Users className="w-4 h-4 text-[#204B62]" />
                <div>
                  <p className="text-[#666666]">Students</p>
                  <p className="text-[#333333]">{batch.students} / {batch.capacity}</p>
                </div>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <BookOpen className="w-4 h-4 text-[#204B62]" />
                <div>
                  <p className="text-[#666666]">Attendance</p>
                  <p className={`${
                    batch.attendance >= 90 ? "text-green-600" :
                    batch.attendance >= 75 ? "text-yellow-600" :
                    "text-red-600"
                  }`}>
                    {batch.attendance}%
                  </p>
                </div>
              </div>
            </div>

            <div className="border-t border-[#E0D5CC] pt-4 space-y-3">
              <div>
                <p className="text-xs text-[#666666] mb-2">Assigned Teacher</p>
                <p className="text-sm text-[#333333]">{batch.teacher}</p>
              </div>
              <div>
                <p className="text-xs text-[#666666] mb-2">Courses</p>
                <div className="flex flex-wrap gap-2">
                  {batch.courses.map((course, idx) => (
                    <Badge key={idx} className="bg-[#6F8E98]/10 text-[#204B62]">
                      {course}
                    </Badge>
                  ))}
                </div>
              </div>
              <div className="space-y-2">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-[#666666]">Capacity</span>
                  <span className="text-[#333333]">{batch.students} / {batch.capacity} students</span>
                </div>
                <div className="w-full h-2 bg-[#F5EFE7] rounded-full overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-[#870A5A] to-[#441154] rounded-full"
                    style={{ width: `${(batch.students / batch.capacity) * 100}%` }}
                  />
                </div>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
