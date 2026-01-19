import { Shield } from "lucide-react";
import { useAuth } from "../../../contexts/AuthContext";

interface RolePermissions {
  role: string;
  title: string;
  description: string;
  permissions: string[];
  color: string;
}

const rolePermissions: Record<string, RolePermissions> = {
  admin: {
    role: "admin",
    title: "Administrator",
    description: "Full access to all features and settings",
    permissions: [
      "View & Manage All Courses",
      "Manage Students & Teachers",
      "View & Manage Batches",
      "Access Analytics & Reports",
      "Manage Payments",
      "Configure System Settings",
      "Manage Academic Years",
      "Create & Manage Events",
      "Upload & Manage Resources",
      "Create & Grade Assessments",
    ],
    color: "green",
  },
  teacher: {
    role: "teacher",
    title: "Teacher",
    description: "Access to courses, students, and schedule management",
    permissions: [
      "View Assigned Courses",
      "Manage Course Students",
      "View & Update Attendance",
      "View Class Schedule",
      "Create & Grade Assessments",
      "Upload Course Resources",
      "View Student Progress",
      "Manage Course Batches",
    ],
    color: "blue",
  },
  student: {
    role: "student",
    title: "Student",
    description: "Limited access to enrolled courses and personal data",
    permissions: [
      "View Enrolled Courses",
      "View Class Schedule",
      "Access Course Resources",
      "View Grades & Progress",
      "Submit Assessments",
      "View Events",
      "Update Profile",
    ],
    color: "purple",
  },
};

export default function PermissionsTab() {
  const { profile } = useAuth();
  const currentRole = profile?.role || "student";
  const userPermissions = rolePermissions[currentRole];

  const getColorClasses = (color: string) => {
    const colors = {
      green: "bg-green-100 text-green-700 border-green-200",
      blue: "bg-blue-100 text-blue-700 border-blue-200",
      purple: "bg-purple-100 text-purple-700 border-purple-200",
    };
    return colors[color as keyof typeof colors] || colors.purple;
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-3">
        <Shield className="w-6 h-6 text-[#00843D]" />
        <h2 className="text-xl font-semibold text-[#333333]">
          Roles & Permissions
        </h2>
      </div>

      {/* Current User Role Highlight */}
      <div className="p-6 bg-[#00843D]/5 rounded-xl border border-[#00843D]/20">
        <div className="flex items-center gap-3 mb-2">
          <div className="w-12 h-12 bg-gradient-to-br from-[#00843D] to-[#00662F] rounded-full flex items-center justify-center">
            <Shield className="w-6 h-6 text-white" />
          </div>
          <div>
            <h3 className="text-lg font-bold text-[#333333]">Your Role</h3>
            <p className="text-2xl font-bold text-[#00843D] capitalize">
              {userPermissions.title}
            </p>
          </div>
        </div>
        <p className="text-[#666666] mb-4">{userPermissions.description}</p>
        <div className="flex flex-wrap gap-2">
          {userPermissions.permissions.map((permission) => (
            <span
              key={permission}
              className="px-3 py-1 bg-white/80 backdrop-blur-sm text-[#204B62] rounded-full text-xs font-semibold border border-white/40"
            >
              {permission}
            </span>
          ))}
        </div>
      </div>

      {/* All Roles Overview */}
      <div>
        <h3 className="text-lg font-semibold text-[#333333] mb-4">
          All Roles Overview
        </h3>
        <div className="space-y-4">
          {Object.values(rolePermissions).map((roleData) => (
            <div
              key={roleData.role}
              className={`p-4 bg-white border border-gray-200 shadow-sm rounded-lg ${roleData.role === currentRole ? "ring-2 ring-[#00843D]" : ""
                }`}
            >
              <div className="flex items-center justify-between mb-3">
                <div>
                  <h3 className="text-lg text-[#333333] font-semibold flex items-center gap-2">
                    {roleData.title}
                    {roleData.role === currentRole && (
                      <span className="px-2 py-0.5 bg-[#00843D] text-white text-xs rounded-full">
                        Your Role
                      </span>
                    )}
                  </h3>
                  <p className="text-sm text-[#666666]">{roleData.description}</p>
                </div>
                <span
                  className={`px-3 py-1 rounded-full text-xs font-semibold ${getColorClasses(
                    roleData.color
                  )}`}
                >
                  {roleData.permissions.length} Permissions
                </span>
              </div>
              <div className="flex flex-wrap gap-2">
                {roleData.permissions.map((permission) => (
                  <span
                    key={permission}
                    className="px-3 py-1 bg-white/60 text-[#204B62] rounded-full text-xs font-semibold border border-white/40"
                  >
                    {permission}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="bg-[#C2922E]/5 border border-[#C2922E]/20 rounded-lg p-4">
        <p className="text-sm text-[#8B671F]">
          <strong>Note:</strong> Roles and permissions are managed by system
          administrators and cannot be self-modified. Contact your administrator
          if you need different access levels.
        </p>
      </div>
    </div>
  );
}