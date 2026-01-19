// import { User, Bell, Palette, Shield, Calendar, Save } from "lucide-react";
// import { Card } fro../../components/ui/cardard";
// import { Button } fro../../components/ui/buttonton";
// import { Input } fro../../components/ui/inputput";
// import { Label } fro../../components/ui/labelbel";
// import { Tabs, TabsContent, TabsList, TabsTrigger } fro../../components/ui/tabsabs";
// import { Switch } fro../../components/ui/switchtch";
// import { Separator } fro../../components/ui/separatortor";
// import { Avatar, AvatarFallback } fro../../components/ui/avatartar";

// export function Settings() {
//   return (
//     <div className="p-6 space-y-6 bg-gradient-to-br from-purple-50 via-pink-50 to-teal-50 min-h-screen">
//       {/* Header */}
//       <div>
//         <h1 className="text-3xl font-bold text-[#333333] mb-2">Settings</h1>
//         <p className="text-[#666666]">Manage your account and platform preferences</p>
//       </div>

//       <Tabs defaultValue="profile" className="space-y-6">
//         <TabsList className="bg-white/40 backdrop-blur-xl border border-white/20 shadow-lg rounded-xl">
//           <TabsTrigger value="profile" className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-[#870A5A] data-[state=active]:to-[#441154] data-[state=active]:text-white flex items-center gap-2 rounded-lg px-4 py-2 transition-all">
//             <User className="w-4 h-4" />
//             Profile
//           </TabsTrigger>
//           <TabsTrigger value="notifications" className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-[#870A5A] data-[state=active]:to-[#441154] data-[state=active]:text-white flex items-center gap-2 rounded-lg px-4 py-2 transition-all">
//             <Bell className="w-4 h-4" />
//             Notifications
//           </TabsTrigger>
//           <TabsTrigger value="branding" className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-[#870A5A] data-[state=active]:to-[#441154] data-[state=active]:text-white flex items-center gap-2 rounded-lg px-4 py-2 transition-all">
//             <Palette className="w-4 h-4" />
//             Branding
//           </TabsTrigger>
//           <TabsTrigger value="permissions" className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-[#870A5A] data-[state=active]:to-[#441154] data-[state=active]:text-white flex items-center gap-2 rounded-lg px-4 py-2 transition-all">
//             <Shield className="w-4 h-4" />
//             Permissions
//           </TabsTrigger>
//           <TabsTrigger value="academic" className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-[#870A5A] data-[state=active]:to-[#441154] data-[state=active]:text-white flex items-center gap-2 rounded-lg px-4 py-2 transition-all">
//             <Calendar className="w-4 h-4" />
//             Academic Year
//           </TabsTrigger>
//         </TabsList>

//         {/* Profile */}
//         <TabsContent value="profile" className="space-y-6">
//           <Card className="p-6 bg-white/40 backdrop-blur-xl border border-white/20 shadow-xl rounded-2xl">
//             <h2 className="text-xl font-semibold text-[#333333] mb-6">User Profile</h2>
//             <div className="flex items-center gap-6 mb-6">
//               <Avatar className="w-24 h-24 bg-gradient-to-br from-[#870A5A] to-[#441154] shadow-lg">
//                 <AvatarFallback className="text-white text-2xl">AU</AvatarFallback>
//               </Avatar>
//               <div>
//                 <Button className="bg-gradient-to-r from-[#870A5A] to-[#a30d6f] hover:from-[#a30d6f] hover:to-[#870A5A] text-white mb-2 shadow-lg">
//                   Change Photo
//                 </Button>
//                 <p className="text-sm text-[#666666]">JPG, PNG or GIF (Max 2MB)</p>
//               </div>
//             </div>
//             <Separator className="my-6" />
//             <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
//               <div className="space-y-2">
//                 <Label htmlFor="fullName">Full Name</Label>
//                 <Input id="fullName" defaultValue="Admin User" className="bg-white/60 border border-white/20 backdrop-blur-md" />
//               </div>
//               <div className="space-y-2">
//                 <Label htmlFor="email">Email Address</Label>
//                 <Input id="email" type="email" defaultValue="admin@islamicacademy.com" className="bg-white/60 border border-white/20 backdrop-blur-md" />
//               </div>
//               <div className="space-y-2">
//                 <Label htmlFor="phone">Phone Number</Label>
//                 <Input id="phone" defaultValue="+1 (555) 000-0000" className="bg-white/60 border border-white/20 backdrop-blur-md" />
//               </div>
//               <div className="space-y-2">
//                 <Label htmlFor="role">Role</Label>
//                 <Input id="role" defaultValue="Administrator" disabled className="bg-[#F5EFE7] border border-white/20" />
//               </div>
//             </div>
//             <Separator className="my-6" />
//             <div className="space-y-4">
//               <h3 className="text-lg font-semibold text-[#333333]">Change Password</h3>
//               <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
//                 <div className="space-y-2">
//                   <Label htmlFor="currentPassword">Current Password</Label>
//                   <Input id="currentPassword" type="password" className="bg-white/60 border border-white/20 backdrop-blur-md" />
//                 </div>
//                 <div className="space-y-2">
//                   <Label htmlFor="newPassword">New Password</Label>
//                   <Input id="newPassword" type="password" className="bg-white/60 border border-white/20 backdrop-blur-md" />
//                 </div>
//                 <div className="space-y-2">
//                   <Label htmlFor="confirmPassword">Confirm Password</Label>
//                   <Input id="confirmPassword" type="password" className="bg-white/60 border border-white/20 backdrop-blur-md" />
//                 </div>
//               </div>
//             </div>
//             <div className="flex justify-end mt-6">
//               <Button className="bg-gradient-to-r from-[#870A5A] to-[#441154] hover:from-[#441154] hover:to-[#870A5A] text-white shadow-lg flex items-center">
//                 <Save className="w-4 h-4 mr-2" />
//                 Save Changes
//               </Button>
//             </div>
//           </Card>
//         </TabsContent>

//         {/* Notifications */}
//         <TabsContent value="notifications" className="space-y-6">
//           <Card className="p-6 bg-white/40 backdrop-blur-xl border border-white/20 shadow-xl rounded-2xl">
//             <h2 className="text-xl font-semibold text-[#333333] mb-6">Notification Preferences</h2>
//             <div className="space-y-6">
//               {[
//                 { label: "Email Notifications", desc: "Receive email updates about important activities", defaultChecked: true },
//                 { label: "New Enrollment Alerts", desc: "Get notified when a new student enrolls", defaultChecked: true },
//                 { label: "Payment Notifications", desc: "Alerts for successful and failed payments", defaultChecked: true },
//                 { label: "Course Completion Alerts", desc: "Notifications when students complete courses", defaultChecked: false },
//                 { label: "Weekly Reports", desc: "Receive weekly summary of platform activity", defaultChecked: true },
//                 { label: "Event Reminders", desc: "Get reminded about upcoming events", defaultChecked: true },
//               ].map(({ label, desc, defaultChecked }, idx) => (
//                 <div key={idx} className="flex items-center justify-between p-4 bg-white/50 rounded-lg border border-white/20 shadow-inner">
//                   <div>
//                     <p className="text-[#333333] font-semibold">{label}</p>
//                     <p className="text-sm text-[#666666]">{desc}</p>
//                   </div>
//                   <Switch defaultChecked={defaultChecked} />
//                 </div>
//               ))}
//             </div>
//             <div className="flex justify-end mt-6">
//               <Button className="bg-gradient-to-r from-[#870A5A] to-[#441154] hover:from-[#441154] hover:to-[#870A5A] text-white shadow-lg flex items-center">
//                 <Save className="w-4 h-4 mr-2" />
//                 Save Preferences
//               </Button>
//             </div>
//           </Card>
//         </TabsContent>

//         {/* Branding */}
//         <TabsContent value="branding" className="space-y-6">
//           <Card className="p-6 bg-white/40 backdrop-blur-xl border border-white/20 shadow-xl rounded-2xl">
//             <h2 className="text-xl font-semibold text-[#333333] mb-6">Branding & Theme</h2>
//             <div className="space-y-6">
//               <div>
//                 <Label>Academy Logo</Label>
//                 <div className="mt-2 flex items-center gap-4">
//                   <div className="w-20 h-20 bg-gradient-to-br from-[#870A5A] to-[#441154] rounded-lg flex items-center justify-center shadow-lg text-white text-2xl font-bold">
//                     IA
//                   </div>
//                   <Button variant="outline" className="border-white/20">Upload New Logo</Button>
//                 </div>
//               </div>
//               <Separator />
//               <div>
//                 <h3 className="text-lg font-semibold text-[#333333] mb-4">Color Palette</h3>
//                 <p className="text-sm text-[#666666] mb-4">Current theme colors (as specified)</p>
//                 <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
//                   {[
//                     { label: "Primary - Maroon", color: "#870A5A" },
//                     { label: "Secondary - Purple", color: "#441154" },
//                     { label: "Accent - Dark Teal", color: "#204B62" },
//                     { label: "Light Teal", color: "#6F8E98" },
//                     { label: "Background - Cream", color: "#FFFAF0" },
//                     { label: "Text - Charcoal", color: "#333333" },
//                   ].map(({ label, color }) => (
//                     <div key={label} className="space-y-2">
//                       <div className={`w-full h-20 rounded-lg border-2 border-white/20`} style={{ backgroundColor: color }} />
//                       <p className="text-sm text-[#333333]">{label}</p>
//                       <p className="text-xs text-[#666666]">{color}</p>
//                     </div>
//                   ))}
//                 </div>
//               </div>
//             </div>
//           </Card>
//         </TabsContent>

//         {/* Permissions */}
//         <TabsContent value="permissions" className="space-y-6">
//           <Card className="p-6 bg-white/40 backdrop-blur-xl border border-white/20 shadow-xl rounded-2xl">
//             <h2 className="text-xl font-semibold text-[#333333] mb-6">Roles & Permissions</h2>
//             <div className="space-y-4">
//               <div className="p-4 bg-white/50 rounded-lg border border-white/20 shadow-inner">
//                 <h3 className="text-lg text-[#333333] mb-2 font-semibold">Administrator</h3>
//                 <p className="text-sm text-[#666666] mb-3">Full access to all features and settings</p>
//                 <div className="flex flex-wrap gap-2">
//                   <span className="px-3 py-1 bg-green-100 text-green-700 rounded-full text-xs font-semibold">All Permissions</span>
//                 </div>
//               </div>
//               <div className="p-4 bg-white/50 rounded-lg border border-white/20 shadow-inner">
//                 <h3 className="text-lg text-[#333333] mb-2 font-semibold">Teacher</h3>
//                 <p className="text-sm text-[#666666] mb-3">Access to courses, students, and schedule</p>
//                 <div className="flex flex-wrap gap-2">
//                   <span className="px-3 py-1 bg-white/20 text-[#204B62] rounded-full text-xs font-semibold">View Courses</span>
//                   <span className="px-3 py-1 bg-white/20 text-[#204B62] rounded-full text-xs font-semibold">Manage Students</span>
//                   <span className="px-3 py-1 bg-white/20 text-[#204B62] rounded-full text-xs font-semibold">View Schedule</span>
//                   <span className="px-3 py-1 bg-white/20 text-[#204B62] rounded-full text-xs font-semibold">Update Attendance</span>
//                 </div>
//               </div>
//               <div className="p-4 bg-white/50 rounded-lg border border-white/20 shadow-inner">
//                 <h3 className="text-lg text-[#333333] mb-2 font-semibold">Student</h3>
//                 <p className="text-sm text-[#666666] mb-3">Limited access to enrolled courses</p>
//                 <div className="flex flex-wrap gap-2">
//                   <span className="px-3 py-1 bg-white/20 text-[#204B62] rounded-full text-xs font-semibold">View My Courses</span>
//                   <span className="px-3 py-1 bg-white/20 text-[#204B62] rounded-full text-xs font-semibold">View Schedule</span>
//                   <span className="px-3 py-1 bg-white/20 text-[#204B62] rounded-full text-xs font-semibold">View Grades</span>
//                 </div>
//               </div>
//             </div>
//           </Card>
//         </TabsContent>

//         {/* Academic Year */}
//         <TabsContent value="academic" className="space-y-6">
//           <Card className="p-6 bg-white/40 backdrop-blur-xl border border-white/20 shadow-xl rounded-2xl">
//             <h2 className="text-xl font-semibold text-[#333333] mb-6">Academic Year Settings</h2>
//             <div className="space-y-6">
//               <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
//                 <div className="space-y-2">
//                   <Label htmlFor="yearStart">Academic Year Start</Label>
//                   <Input id="yearStart" type="date" defaultValue="2025-09-01" className="bg-white/60 border border-white/20 backdrop-blur-md" />
//                 </div>
//                 <div className="space-y-2">
//                   <Label htmlFor="yearEnd">Academic Year End</Label>
//                   <Input id="yearEnd" type="date" defaultValue="2026-06-30" className="bg-white/60 border border-white/20 backdrop-blur-md" />
//                 </div>
//               </div>
//               <Separator />
//               <div>
//                 <h3 className="text-lg font-semibold text-[#333333] mb-4">Term/Semester Breaks</h3>
//                 <div className="space-y-3">
//                   {[
//                     { name: "Winter Break", dates: "Dec 20, 2025 - Jan 5, 2026" },
//                     { name: "Spring Break", dates: "Mar 15, 2026 - Mar 22, 2026" },
//                     { name: "Ramadan Break", dates: "Mar 1, 2026 - Apr 1, 2026" },
//                   ].map(({ name, dates }, idx) => (
//                     <div key={idx} className="p-4 bg-white/50 rounded-lg border border-white/20 shadow-inner flex items-center justify-between">
//                       <div>
//                         <p className="text-[#333333] font-semibold">{name}</p>
//                         <p className="text-sm text-[#666666]">{dates}</p>
//                       </div>
//                       <Button variant="ghost" size="sm" className="text-gradient-to-r from-[#870A5A] to-[#a30d6f]">
//                         Edit
//                       </Button>
//                     </div>
//                   ))}
//                 </div>
//                 <Button variant="outline" className="mt-4 border-gradient-to-r from-[#870A5A] to-[#a30d6f] text-[#870A5A] font-semibold">
//                   Add Break Period
//                 </Button>
//               </div>
//             </div>
//             <div className="flex justify-end mt-6">
//               <Button className="bg-gradient-to-r from-[#870A5A] to-[#441154] hover:from-[#441154] hover:to-[#870A5A] text-white shadow-lg flex items-center">
//                 <Save className="w-4 h-4 mr-2" />
//                 Save Academic Settings
//               </Button>
//             </div>
//           </Card>
//         </TabsContent>
//       </Tabs>
//     </div>
//   );
// }
import { User, Bell, Palette, Shield, Calendar } from "lucide-react";
import { Card } from "../../components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../../components/ui/tabs";
import { useAuth } from "../../contexts/AuthContext";
import ProfileTab from "./components/ProfileTab";
import NotificationsTab from "./components/NotificationsTab";
import BrandingTab from "./components/BrandingTab";
import PermissionsTab from "./components/PermissionsTab";
import AcademicYearTab from "./components/AcademicYearTab";

export function Settings() {
  const { profile } = useAuth();
  const isAdmin = profile?.role === 'admin';

  return (
    <div className="p-6 space-y-6 bg-transparent min-h-screen">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-[#333333] mb-2">Settings</h1>
        <p className="text-[#666666]">Manage your account and platform preferences</p>
      </div>

      <Tabs defaultValue="profile" className="space-y-6">
        <TabsList className="bg-white border border-gray-200 shadow-sm rounded-xl p-1">
          <TabsTrigger
            value="profile"
            className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-[#00843D] data-[state=active]:to-[#00662F] data-[state=active]:text-white flex items-center gap-2 rounded-lg px-4 py-2 transition-all"
          >
            <User className="w-4 h-4" />
            Profile
          </TabsTrigger>

          <TabsTrigger
            value="notifications"
            className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-[#204B62] data-[state=active]:to-[#1a3c4f] data-[state=active]:text-white flex items-center gap-2 rounded-lg px-4 py-2 transition-all"
          >
            <Bell className="w-4 h-4" />
            Notifications
          </TabsTrigger>

          {isAdmin && (
            <TabsTrigger
              value="branding"
              className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-[#C2922E] data-[state=active]:to-[#A07622] data-[state=active]:text-white flex items-center gap-2 rounded-lg px-4 py-2 transition-all"
            >
              <Palette className="w-4 h-4" />
              Branding
            </TabsTrigger>
          )}

          <TabsTrigger
            value="permissions"
            className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-[#7E0B0B] data-[state=active]:to-[#5C0808] data-[state=active]:text-white flex items-center gap-2 rounded-lg px-4 py-2 transition-all"
          >
            <Shield className="w-4 h-4" />
            Permissions
          </TabsTrigger>

          {isAdmin && (
            <TabsTrigger
              value="academic"
              className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-[#204B62] data-[state=active]:to-[#1a3c4f] data-[state=active]:text-white flex items-center gap-2 rounded-lg px-4 py-2 transition-all"
            >
              <Calendar className="w-4 h-4" />
              Academic Year
            </TabsTrigger>
          )}
        </TabsList>

        {/* Profile Tab */}
        <TabsContent value="profile">
          <Card className="p-6 bg-white border border-gray-200 shadow-xl rounded-2xl">
            <ProfileTab />
          </Card>
        </TabsContent>

        {/* Notifications Tab */}
        <TabsContent value="notifications">
          <Card className="p-6 bg-white border border-gray-200 shadow-xl rounded-2xl">
            <NotificationsTab />
          </Card>
        </TabsContent>

        {/* Branding Tab - Admin Only */}
        {isAdmin && (
          <TabsContent value="branding">
            <Card className="p-6 bg-white border border-gray-200 shadow-xl rounded-2xl">
              <BrandingTab />
            </Card>
          </TabsContent>
        )}

        {/* Permissions Tab */}
        <TabsContent value="permissions">
          <Card className="p-6 bg-white border border-gray-200 shadow-xl rounded-2xl">
            <PermissionsTab />
          </Card>
        </TabsContent>

        {/* Academic Year Tab - Admin Only */}
        {isAdmin && (
          <TabsContent value="academic">
            <Card className="p-6 bg-white border border-gray-200 shadow-xl rounded-2xl">
              <AcademicYearTab />
            </Card>
          </TabsContent>
        )}
      </Tabs>
    </div>
  );
}