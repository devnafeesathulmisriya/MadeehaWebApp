// import { useState, useRef } from "react";
// import { Save, Upload, Loader2, Camera } from "lucide-react";
// import { Button } from "../../../components/ui/button";
// import { Input } from "../../../components/ui/input";
// import { Label } from "../../../components/ui/label";
// import { Separator } from "../../../components/ui/separator";
// import { Avatar, AvatarFallback, AvatarImage } from "../../../components/ui/avatar";
// import { useAuth } from "../../../contexts/AuthContext";
// import {
//   useUserProfile,
//   useUpdateProfile,
//   useUploadAvatar,
//   useChangePassword,
// } from "../../../hooks/useSettings";
// import {
//   Dialog,
//   DialogContent,
//   DialogDescription,
//   DialogFooter,
//   DialogHeader,
//   DialogTitle,
// } from "../../../components/ui/dialog";

// export default function ProfileTab() {
//   const { profile: authProfile } = useAuth();
//   const { data: profile, isLoading } = useUserProfile();
//   const updateProfile = useUpdateProfile();
//   const uploadAvatar = useUploadAvatar();
//   const changePassword = useChangePassword();

//   const [formData, setFormData] = useState({
//     name: "",
//     email: "",
//     phone: "",
//   });

//   const [passwordData, setPasswordData] = useState({
//     currentPassword: "",
//     newPassword: "",
//     confirmPassword: "",
//   });

//   const [showPasswordDialog, setShowPasswordDialog] = useState(false);
//   const [verifyCurrentPassword, setVerifyCurrentPassword] = useState("");
//   const fileInputRef = useRef<HTMLInputElement>(null);

//   // Update form when profile loads
//   useState(() => {
//     if (profile) {
//       setFormData({
//         name: profile.name || "",
//         email: profile.email || "",
//         phone: profile.phone || "",
//       });
//     }
//   });

//   const handleAvatarClick = () => {
//     fileInputRef.current?.click();
//   };

//   const handleAvatarChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
//     const file = e.target.files?.[0];
//     if (!file || !authProfile?.id) return;

//     // Validate file size (5MB)
//     if (file.size > 5 * 1024 * 1024) {
//       alert("File size must be less than 5MB");
//       return;
//     }

//     // Validate file type
//     const validTypes = ["image/jpeg", "image/png", "image/webp", "image/svg+xml"];
//     if (!validTypes.includes(file.type)) {
//       alert("Only JPG, PNG, WEBP, and SVG files are allowed");
//       return;
//     }

//     uploadAvatar.mutate({ file, userId: authProfile.id });
//   };

//   const handleSubmit = () => {
//     // If email changed, require password verification
//     if (formData.email !== profile?.email) {
//       setShowPasswordDialog(true);
//       return;
//     }

//     updateProfile.mutate(formData);
//   };

//   const handleVerifiedSubmit = () => {
//     if (!verifyCurrentPassword) {
//       alert("Please enter your current password");
//       return;
//     }

//     // TODO: Verify password before proceeding
//     updateProfile.mutate(formData);
//     setShowPasswordDialog(false);
//     setVerifyCurrentPassword("");
//   };

//   const handlePasswordChange = () => {
//     if (passwordData.newPassword !== passwordData.confirmPassword) {
//       alert("New passwords do not match");
//       return;
//     }

//     if (passwordData.newPassword.length < 8) {
//       alert("Password must be at least 8 characters");
//       return;
//     }

//     changePassword.mutate({
//       currentPassword: passwordData.currentPassword,
//       newPassword: passwordData.newPassword,
//     });

//     // Clear form on success
//     setPasswordData({
//       currentPassword: "",
//       newPassword: "",
//       confirmPassword: "",
//     });
//   };

//   if (isLoading) {
//     return (
//       <div className="flex items-center justify-center p-12">
//         <Loader2 className="w-8 h-8 animate-spin text-[#870A5A]" />
//       </div>
//     );
//   }

//   return (
//     <div className="space-y-6">
//       <h2 className="text-xl font-semibold text-[#333333]">User Profile</h2>

//       {/* Avatar Section */}
//       <div className="flex items-center gap-6">
//         <div className="relative group">
//           <Avatar className="w-24 h-24 border-4 border-white shadow-lg">
//             <AvatarImage src={profile?.avatar_url || ""} alt={profile?.name} />
//             <AvatarFallback className="bg-gradient-to-br from-[#00843D] to-[#00662F] text-white text-2xl">
//               {profile?.name?.charAt(0).toUpperCase() || "U"}
//             </AvatarFallback>
//           </Avatar>
//           <button
//             onClick={handleAvatarClick}
//             disabled={uploadAvatar.isPending}
//             className="absolute inset-0 flex items-center justify-center bg-black/50 rounded-full opacity-0 group-hover:opacity-100 transition-opacity"
//           >
//             {uploadAvatar.isPending ? (
//               <Loader2 className="w-6 h-6 text-white animate-spin" />
//             ) : (
//               <Camera className="w-6 h-6 text-white" />
//             )}
//           </button>
//           <input
//             ref={fileInputRef}
//             type="file"
//             accept="image/*"
//             onChange={handleAvatarChange}
//             className="hidden"
//           />
//         </div>
//         <div>
//           <Button
//             onClick={handleAvatarClick}
//             disabled={uploadAvatar.isPending}
//             className="bg-gradient-to-r from-[#870A5A] to-[#a30d6f] hover:from-[#a30d6f] hover:to-[#870A5A] text-white mb-2 shadow-lg"
//           >
//             <Upload className="w-4 h-4 mr-2" />
//             {uploadAvatar.isPending ? "Uploading..." : "Change Photo"}
//           </Button>
//           <p className="text-sm text-[#666666]">JPG, PNG, WEBP or SVG (Max 5MB)</p>
//         </div>
//       </div>

//       <Separator />

//       {/* Profile Form */}
//       <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
//         <div className="space-y-2">
//           <Label htmlFor="fullName">Full Name</Label>
//           <Input
//             id="fullName"
//             value={profile?.name || ""}
//             onChange={(e) => setFormData({ ...formData, name: e.target.value })}
//             className="bg-white border-gray-200 focus:border-[#00843D] transition-all"
//           />
//         </div>
//         <div className="space-y-2">
//           <Label htmlFor="email">Email Address</Label>
//           <Input
//             id="email"
//             type="email"
//             value={profile?.email || ""}
//             onChange={(e) => setFormData({ ...formData, email: e.target.value })}
//             className="bg-white border-gray-200 focus:border-[#00843D] transition-all"
//           />
//         </div>
//         <div className="space-y-2">
//           <Label htmlFor="phone">Phone Number</Label>
//           <Input
//             id="phone"
//             value={profile?.phone || ""}
//             onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
//             className="bg-white border-gray-200 focus:border-[#00843D] transition-all"
//           />
//         </div>
//         <div className="space-y-2">
//           <Label htmlFor="role">Role</Label>
//           <Input
//             id="role"
//             value={profile?.role || ""}
//             disabled
//             className="bg-[#F5EFE7] border border-white/20 capitalize"
//           />
//         </div>
//       </div>

//       <Separator />

//       {/* Password Change */}
//       <div className="space-y-4">
//         <h3 className="text-lg font-semibold text-[#333333]">Change Password</h3>
//         <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
//           <div className="space-y-2">
//             <Label htmlFor="currentPassword">Current Password</Label>
//             <Input
//               id="currentPassword"
//               type="password"
//               value={passwordData.currentPassword}
//               onChange={(e) =>
//                 setPasswordData({ ...passwordData, currentPassword: e.target.value })
//               }
//               className="bg-white border-gray-200 focus:border-[#00843D] transition-all"
//             />
//           </div>
//           <div className="space-y-2">
//             <Label htmlFor="newPassword">New Password</Label>
//             <Input
//               id="newPassword"
//               type="password"
//               value={passwordData.newPassword}
//               onChange={(e) =>
//                 setPasswordData({ ...passwordData, newPassword: e.target.value })
//               }
//               className="bg-white border-gray-200 focus:border-[#00843D] transition-all"
//             />
//           </div>
//           <div className="space-y-2">
//             <Label htmlFor="confirmPassword">Confirm Password</Label>
//             <Input
//               id="confirmPassword"
//               type="password"
//               value={passwordData.confirmPassword}
//               onChange={(e) =>
//                 setPasswordData({ ...passwordData, confirmPassword: e.target.value })
//               }
//               className="bg-white border-gray-200 focus:border-[#00843D] transition-all"
//             />
//           </div>
//         </div>
//         <Button
//           onClick={handlePasswordChange}
//           disabled={changePassword.isPending || !passwordData.currentPassword}
//           variant="outline"
//           className="border-[#870A5A] text-[#870A5A] hover:bg-[#870A5A] hover:text-white"
//         >
//           {changePassword.isPending ? (
//             <>
//               <Loader2 className="w-4 h-4 mr-2 animate-spin" />
//               Changing...
//             </>
//           ) : (
//             "Change Password"
//           )}
//         </Button>
//       </div>

//       {/* Save Button */}
//       <div className="flex justify-end pt-4">
//         <Button
//           onClick={handleSubmit}
//           disabled={updateProfile.isPending}
//           className="bg-gradient-to-r from-[#870A5A] to-[#441154] hover:from-[#441154] hover:to-[#870A5A] text-white shadow-lg flex items-center"
//         >
//           {updateProfile.isPending ? (
//             <>
//               <Loader2 className="w-4 h-4 mr-2 animate-spin" />
//               Saving...
//             </>
//           ) : (
//             <>
//               <Save className="w-4 h-4 mr-2" />
//               Save Changes
//             </>
//           )}
//         </Button>
//       </div>

//       {/* Password Verification Dialog */}
//       <Dialog open={showPasswordDialog} onOpenChange={setShowPasswordDialog}>
//         <DialogContent className="bg-white/90 backdrop-blur-xl">
//           <DialogHeader>
//             <DialogTitle>Verify Your Identity</DialogTitle>
//             <DialogDescription>
//               Please enter your current password to change your email address.
//             </DialogDescription>
//           </DialogHeader>
//           <div className="space-y-4 py-4">
//             <div className="space-y-2">
//               <Label htmlFor="verifyPassword">Current Password</Label>
//               <Input
//                 id="verifyPassword"
//                 type="password"
//                 value={verifyCurrentPassword}
//                 onChange={(e) => setVerifyCurrentPassword(e.target.value)}
//                 placeholder="Enter your current password"
//               />
//             </div>
//           </div>
//           <DialogFooter>
//             <Button
//               variant="outline"
//               onClick={() => {
//                 setShowPasswordDialog(false);
//                 setVerifyCurrentPassword("");
//               }}
//             >
//               Cancel
//             </Button>
//             <Button
//               onClick={handleVerifiedSubmit}
//               className="bg-gradient-to-r from-[#870A5A] to-[#441154]"
//             >
//               Verify & Save
//             </Button>
//           </DialogFooter>
//         </DialogContent>
//       </Dialog>
//     </div>
//   );
// }

import { useState, useRef, useEffect } from "react";
import { Save, Upload, Loader2, Camera } from "lucide-react";
import { Button } from "../../../components/ui/button";
import { Input } from "../../../components/ui/input";
import { Label } from "../../../components/ui/label";
import { Separator } from "../../../components/ui/separator";
import { Avatar, AvatarFallback, AvatarImage } from "../../../components/ui/avatar";
import { useAuth } from "../../../contexts/AuthContext";
import {
  useUserProfile,
  useUpdateProfile,
  useUploadAvatar,
  useChangePassword,
} from "../../../hooks/useSettings";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "../../../components/ui/dialog";

export default function ProfileTab() {
  const { profile: authProfile } = useAuth();
  const { data: profile, isLoading } = useUserProfile();
  const updateProfile = useUpdateProfile();
  const uploadAvatar = useUploadAvatar();
  const changePassword = useChangePassword();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
  });

  const [passwordData, setPasswordData] = useState({
    currentPassword: "",
    newPassword: "",
    confirmPassword: "",
  });

  const [showPasswordDialog, setShowPasswordDialog] = useState(false);
  const [verifyCurrentPassword, setVerifyCurrentPassword] = useState("");
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Update form when profile loads - FIXED: Changed from useState to useEffect
  useEffect(() => {
    if (profile) {
      setFormData({
        name: profile.name || "",
        email: profile.email || "",
        phone: profile.phone || "",
      });
    }
  }, [profile]);

  const handleAvatarClick = () => {
    fileInputRef.current?.click();
  };

  const handleAvatarChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file || !authProfile?.id) return;

    // Validate file size (5MB)
    if (file.size > 5 * 1024 * 1024) {
      alert("File size must be less than 5MB");
      return;
    }

    // Validate file type
    const validTypes = ["image/jpeg", "image/png", "image/webp", "image/svg+xml"];
    if (!validTypes.includes(file.type)) {
      alert("Only JPG, PNG, WEBP, and SVG files are allowed");
      return;
    }

    uploadAvatar.mutate({ file, userId: authProfile.id });
  };

  const handleSubmit = () => {
    // If email changed, require password verification
    if (formData.email !== profile?.email) {
      setShowPasswordDialog(true);
      return;
    }

    updateProfile.mutate(formData);
  };

  const handleVerifiedSubmit = () => {
    if (!verifyCurrentPassword) {
      alert("Please enter your current password");
      return;
    }

    // TODO: Verify password before proceeding
    updateProfile.mutate(formData);
    setShowPasswordDialog(false);
    setVerifyCurrentPassword("");
  };

  const handlePasswordChange = () => {
    if (passwordData.newPassword !== passwordData.confirmPassword) {
      alert("New passwords do not match");
      return;
    }

    if (passwordData.newPassword.length < 8) {
      alert("Password must be at least 8 characters");
      return;
    }

    changePassword.mutate({
      currentPassword: passwordData.currentPassword,
      newPassword: passwordData.newPassword,
    });

    // Clear form on success
    setPasswordData({
      currentPassword: "",
      newPassword: "",
      confirmPassword: "",
    });
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center p-12">
        <Loader2 className="w-8 h-8 animate-spin text-[#00843D]" />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <h2 className="text-xl font-semibold text-[#333333]">User Profile</h2>

      {/* Avatar Section */}
      <div className="flex items-center gap-6">
        <div className="relative group">
          <Avatar className="w-24 h-24 border-4 border-white shadow-lg">
            {/* Add cache busting by appending timestamp */}
            <AvatarImage
              src={profile?.avatar_url ? `${profile.avatar_url}?t=${Date.now()}` : ""}
              alt={profile?.name}
            />
            <AvatarFallback className="bg-gradient-to-br from-[#00843D] to-[#00662F] text-white text-2xl">
              {profile?.name?.charAt(0).toUpperCase() || "U"}
            </AvatarFallback>
          </Avatar>
          <button
            onClick={handleAvatarClick}
            disabled={uploadAvatar.isPending}
            className="absolute inset-0 flex items-center justify-center bg-black/50 rounded-full opacity-0 group-hover:opacity-100 transition-opacity"
          >
            {uploadAvatar.isPending ? (
              <Loader2 className="w-6 h-6 text-white animate-spin" />
            ) : (
              <Camera className="w-6 h-6 text-white" />
            )}
          </button>
          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            onChange={handleAvatarChange}
            className="hidden"
          />
        </div>
        <div>
          <Button
            onClick={handleAvatarClick}
            disabled={uploadAvatar.isPending}
            className="bg-gradient-to-r from-[#00843D] to-[#00662F] hover:from-[#00662F] hover:to-[#00843D] text-white mb-2 shadow-lg"
          >
            <Upload className="w-4 h-4 mr-2" />
            {uploadAvatar.isPending ? "Uploading..." : "Change Photo"}
          </Button>
          <p className="text-sm text-[#666666]">JPG, PNG, WEBP or SVG (Max 5MB)</p>
        </div>
      </div>

      <Separator />

      {/* Profile Form - FIXED: Use formData instead of profile */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="space-y-2">
          <Label htmlFor="fullName">Full Name</Label>
          <Input
            id="fullName"
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            className="bg-white border-gray-200 focus:border-[#00843D] transition-all"
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="email">Email Address</Label>
          <Input
            id="email"
            type="email"
            value={formData.email}
            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
            className="bg-white border-gray-200 focus:border-[#00843D] transition-all"
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="phone">Phone Number</Label>
          <Input
            id="phone"
            value={formData.phone}
            onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
            className="bg-white border-gray-200 focus:border-[#00843D] transition-all"
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="role">Role</Label>
          <Input
            id="role"
            value={profile?.role || ""}
            disabled
            className="bg-gray-50 border border-gray-200 capitalize"
          />
        </div>
      </div>

      <Separator />

      {/* Password Change */}
      <div className="space-y-4">
        <h3 className="text-lg font-semibold text-[#333333]">Change Password</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="space-y-2">
            <Label htmlFor="currentPassword">Current Password</Label>
            <Input
              id="currentPassword"
              type="password"
              value={passwordData.currentPassword}
              onChange={(e) =>
                setPasswordData({ ...passwordData, currentPassword: e.target.value })
              }
              className="bg-white border-gray-200 focus:border-[#00843D] transition-all"
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="newPassword">New Password</Label>
            <Input
              id="newPassword"
              type="password"
              value={passwordData.newPassword}
              onChange={(e) =>
                setPasswordData({ ...passwordData, newPassword: e.target.value })
              }
              className="bg-white border-gray-200 focus:border-[#00843D] transition-all"
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="confirmPassword">Confirm Password</Label>
            <Input
              id="confirmPassword"
              type="password"
              value={passwordData.confirmPassword}
              onChange={(e) =>
                setPasswordData({ ...passwordData, confirmPassword: e.target.value })
              }
              className="bg-white border-gray-200 focus:border-[#00843D] transition-all"
            />
          </div>
        </div>
        <Button
          onClick={handlePasswordChange}
          disabled={changePassword.isPending || !passwordData.currentPassword}
          variant="outline"
          className="border-[#00843D] text-[#00843D] hover:bg-[#00843D] hover:text-white"
        >
          {changePassword.isPending ? (
            <>
              <Loader2 className="w-4 h-4 mr-2 animate-spin" />
              Changing...
            </>
          ) : (
            "Change Password"
          )}
        </Button>
      </div>

      {/* Save Button */}
      <div className="flex justify-end pt-4">
        <Button
          onClick={handleSubmit}
          disabled={updateProfile.isPending}
          className="bg-gradient-to-r from-[#00843D] to-[#00662F] hover:from-[#00662F] hover:to-[#00843D] text-white shadow-lg flex items-center"
        >
          {updateProfile.isPending ? (
            <>
              <Loader2 className="w-4 h-4 mr-2 animate-spin" />
              Saving...
            </>
          ) : (
            <>
              <Save className="w-4 h-4 mr-2" />
              Save Changes
            </>
          )}
        </Button>
      </div>

      {/* Password Verification Dialog */}
      <Dialog open={showPasswordDialog} onOpenChange={setShowPasswordDialog}>
        <DialogContent className="bg-white border-gray-200 shadow-xl">
          <DialogHeader>
            <DialogTitle>Verify Your Identity</DialogTitle>
            <DialogDescription>
              Please enter your current password to change your email address.
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div className="space-y-2">
              <Label htmlFor="verifyPassword">Current Password</Label>
              <Input
                id="verifyPassword"
                type="password"
                value={verifyCurrentPassword}
                onChange={(e) => setVerifyCurrentPassword(e.target.value)}
                placeholder="Enter your current password"
              />
            </div>
          </div>
          <DialogFooter>
            <Button
              variant="outline"
              onClick={() => {
                setShowPasswordDialog(false);
                setVerifyCurrentPassword("");
              }}
            >
              Cancel
            </Button>
            <Button
              onClick={handleVerifiedSubmit}
              className="bg-gradient-to-r from-[#00843D] to-[#00662F]"
            >
              Verify & Save
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
