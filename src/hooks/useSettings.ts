
// import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
// import { toast } from 'sonner';
// import * as api from '../lib/api/settings';
// import type {
//   UpdateProfileData,
//   UpdateNotificationData,
//   CreateTermBreakData,
// } from '../types/settings';

// // =====================================================
// // PROFILE HOOKS
// // =====================================================

// export function useUserProfile(userId?: string) {
//   return useQuery({
//     queryKey: ['user-profile', userId],
//     queryFn: () => api.getUserProfile(userId),
//     staleTime: 5 * 60 * 1000,
//   });
// }

// export function useUpdateProfile() {
//   const queryClient = useQueryClient();

//   return useMutation({
//     mutationFn: (updates: UpdateProfileData) => api.updateUserProfile(updates),
//     onSuccess: () => {
//       queryClient.invalidateQueries({ queryKey: ['user-profile'] });
//       toast.success('Profile updated successfully');
//     },
//     onError: (error: Error) => {
//       toast.error(error.message || 'Failed to update profile');
//     },
//   });
// }

// export function useUploadAvatar() {
//   const queryClient = useQueryClient();

//   return useMutation({
//     mutationFn: ({ file, userId }: { file: File; userId: string }) =>
//       api.uploadAvatar(file, userId),
//     onSuccess: async (avatarUrl) => {
//       // Update profile with new avatar URL in DB
//       await api.updateUserProfile({ avatar_url: avatarUrl });

//       // Refetch profile so React Query cache (and AuthContext consumer) get fresh data
//       await queryClient.invalidateQueries({ queryKey: ['user-profile'] }); // existing
//       await queryClient.refetchQueries({ queryKey: ['user-profile'] });    // <<< added

//       queryClient.invalidateQueries({ queryKey: ['academy-settings'] });
//       toast.success('Avatar updated successfully');
//     },
//     onError: (error: Error) => {
//       toast.error(error.message || 'Failed to upload avatar');
//     },
//   });
// }

// export function useChangePassword() {
//   return useMutation({
//     mutationFn: ({
//       currentPassword,
//       newPassword,
//     }: {
//       currentPassword: string;
//       newPassword: string;
//     }) => api.changePassword(currentPassword, newPassword),
//     onSuccess: () => {
//       toast.success('Password changed successfully');
//     },
//     onError: (error: Error) => {
//       toast.error(error.message || 'Failed to change password');
//     },
//   });
// }

// // =====================================================
// // NOTIFICATION PREFERENCES HOOKS
// // =====================================================

// export function useNotificationPreferences() {
//   return useQuery({
//     queryKey: ['notification-preferences'],
//     queryFn: () => api.getNotificationPreferences(),
//     staleTime: 5 * 60 * 1000,
//   });
// }

// export function useUpdateNotificationPreferences() {
//   const queryClient = useQueryClient();

//   return useMutation({
//     mutationFn: (updates: UpdateNotificationData) =>
//       api.updateNotificationPreferences(updates),
//     onSuccess: () => {
//       queryClient.invalidateQueries({ queryKey: ['notification-preferences'] });
//       toast.success('Notification preferences updated');
//     },
//     onError: (error: Error) => {
//       toast.error(error.message || 'Failed to update preferences');
//     },
//   });
// }

// // =====================================================
// // ACADEMY SETTINGS HOOKS
// // =====================================================

// export function useAcademySettings() {
//   return useQuery({
//     queryKey: ['academy-settings'],
//     queryFn: () => api.getAcademySettings(),
//     staleTime: 10 * 60 * 1000,
//   });
// }

// export function useUploadAcademyLogo() {
//   const queryClient = useQueryClient();

//   return useMutation({
//     mutationFn: (file: File) => api.uploadAcademyLogo(file),
//     onSuccess: async (logoUrl) => {
//       await api.updateAcademyLogo(logoUrl);
//       queryClient.invalidateQueries({ queryKey: ['academy-settings'] });
//       toast.success('Academy logo updated successfully');
//     },
//     onError: (error: Error) => {
//       toast.error(error.message || 'Failed to upload logo');
//     },
//   });
// }

// // =====================================================
// // ACADEMIC YEAR HOOKS
// // =====================================================

// export function useAcademicYear() {
//   return useQuery({
//     queryKey: ['current-academic-year'],
//     queryFn: () => api.getCurrentAcademicYear(),
//     staleTime: 10 * 60 * 1000,
//   });
// }

// export function useCreateTermBreak() {
//   const queryClient = useQueryClient();

//   return useMutation({
//     mutationFn: (breakData: CreateTermBreakData) =>
//       api.createTermBreak(breakData),
//     onSuccess: () => {
//       queryClient.invalidateQueries({ queryKey: ['current-academic-year'] });
//       toast.success('Term break added successfully');
//     },
//     onError: (error: Error) => {
//       toast.error(error.message || 'Failed to add term break');
//     },
//   });
// }

// export function useUpdateTermBreak() {
//   const queryClient = useQueryClient();

//   return useMutation({
//     mutationFn: ({
//       breakId,
//       updates,
//     }: {
//       breakId: string;
//       updates: Partial<CreateTermBreakData>;
//     }) => api.updateTermBreak(breakId, updates),
//     onSuccess: () => {
//       queryClient.invalidateQueries({ queryKey: ['current-academic-year'] });
//       toast.success('Term break updated successfully');
//     },
//     onError: (error: Error) => {
//       toast.error(error.message || 'Failed to update term break');
//     },
//   });
// }

// export function useDeleteTermBreak() {
//   const queryClient = useQueryClient();

//   return useMutation({
//     mutationFn: (breakId: string) => api.deleteTermBreak(breakId),
//     onSuccess: () => {
//       queryClient.invalidateQueries({ queryKey: ['current-academic-year'] });
//       toast.success('Term break deleted successfully');
//     },
//     onError: (error: Error) => {
//       toast.error(error.message || 'Failed to delete term break');
//     },
//   });
// }

// export function useCreateAcademicYear() {
//   const queryClient = useQueryClient();

//   return useMutation({
//     mutationFn: ({
//       yearName,
//       startDate,
//       endDate,
//     }: {
//       yearName: string;
//       startDate: string;
//       endDate: string;
//     }) => api.createAcademicYear(yearName, startDate, endDate),
//     onSuccess: () => {
//       queryClient.invalidateQueries({ queryKey: ['current-academic-year'] });
//       toast.success('Academic year created successfully');
//     },
//     onError: (error: Error) => {
//       toast.error(error.message || 'Failed to create academic year');
//     },
//   });
// }

// export function useArchiveAcademicYear() {
//   const queryClient = useQueryClient();

//   return useMutation({
//     mutationFn: (yearId: string) => api.archiveAcademicYear(yearId),
//     onSuccess: () => {
//       queryClient.invalidateQueries({ queryKey: ['current-academic-year'] });
//       toast.success('Academic year archived successfully');
//     },
//     onError: (error: Error) => {
//       toast.error(error.message || 'Failed to archive academic year');
//     },
//   });
// }



// src/hooks/useSettings.ts

import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { toast } from 'sonner';
import * as api from '../lib/api/settings';
import type {
  UpdateProfileData,
  UpdateNotificationData,
  CreateTermBreakData,
} from '../types/settings';
import { useAuth } from '../contexts/AuthContext';

// =====================================================
// PROFILE HOOKS
// =====================================================

export function useUserProfile(userId?: string) {
  return useQuery({
    queryKey: ['user-profile', userId],
    queryFn: () => api.getUserProfile(userId),
    staleTime: 5 * 60 * 1000,
  });
}

export function useUpdateProfile() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (updates: UpdateProfileData) => api.updateUserProfile(updates),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['user-profile'] });
      toast.success('Profile updated successfully');
    },
    onError: (error: Error) => {
      toast.error(error.message || 'Failed to update profile');
    },
  });
}

export function useUploadAvatar() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ file, userId }: { file: File; userId: string }) =>
      api.uploadAvatar(file, userId),
    onSuccess: async (avatarUrl) => {
      // Update profile with new avatar URL in DB
      await api.updateUserProfile({ avatar_url: avatarUrl });

      // Refetch profile so React Query cache (and AuthContext consumer) get fresh data
      await queryClient.invalidateQueries({ queryKey: ['user-profile'] });
      await queryClient.refetchQueries({ queryKey: ['user-profile'] });

      queryClient.invalidateQueries({ queryKey: ['academy-settings'] });
      toast.success('Avatar updated successfully');
    },
    onError: (error: Error) => {
      toast.error(error.message || 'Failed to upload avatar');
    },
  });
}

export function useChangePassword() {
  return useMutation({
    mutationFn: ({
      currentPassword,
      newPassword,
    }: {
      currentPassword: string;
      newPassword: string;
    }) => api.changePassword(currentPassword, newPassword),
    onSuccess: () => {
      toast.success('Password changed successfully');
    },
    onError: (error: Error) => {
      toast.error(error.message || 'Failed to change password');
    },
  });
}

// =====================================================
// NOTIFICATION PREFERENCES HOOKS
// =====================================================

export function useNotificationPreferences() {
  return useQuery({
    queryKey: ['notification-preferences'],
    queryFn: () => api.getNotificationPreferences(),
    staleTime: 5 * 60 * 1000,
  });
}

export function useUpdateNotificationPreferences() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (updates: UpdateNotificationData) =>
      api.updateNotificationPreferences(updates),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['notification-preferences'] });
      toast.success('Notification preferences updated');
    },
    onError: (error: Error) => {
      toast.error(error.message || 'Failed to update preferences');
    },
  });
}

// =====================================================
// ACADEMY SETTINGS HOOKS
// =====================================================

export function useAcademySettings() {
  return useQuery({
    queryKey: ['academy-settings'],
    queryFn: () => api.getAcademySettings(),
    staleTime: 10 * 60 * 1000, // 10 minutes
  });
}

export function useAcademyLogo() {
  return useQuery({
    queryKey: ['academy-logo'],
    queryFn: () => api.getAcademyLogo(),
    staleTime: 10 * 60 * 1000, // 10 minutes
  });
}

export function useUploadAcademyLogo() {
  const queryClient = useQueryClient();
  const { user } = useAuth();

  return useMutation({
    mutationFn: (file: File) => api.uploadAcademyLogo(file),
    onSuccess: async (logoUrl) => {
      await api.updateAcademyLogo(logoUrl, user?.id);
      queryClient.invalidateQueries({ queryKey: ['academy-settings'] });
      queryClient.invalidateQueries({ queryKey: ['academy-logo'] });
      await queryClient.refetchQueries({ queryKey: ['academy-logo'] });
      toast.success('Academy logo updated successfully');
    },
    onError: (error: Error) => {
      toast.error(error.message || 'Failed to upload logo');
    },
  });
}

// =====================================================
// ACADEMIC YEAR HOOKS
// =====================================================

export function useAcademicYear() {
  return useQuery({
    queryKey: ['current-academic-year'],
    queryFn: () => api.getCurrentAcademicYear(),
    staleTime: 10 * 60 * 1000,
  });
}

export function useCreateTermBreak() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (breakData: CreateTermBreakData) =>
      api.createTermBreak(breakData),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['current-academic-year'] });
      toast.success('Term break added successfully');
    },
    onError: (error: Error) => {
      toast.error(error.message || 'Failed to add term break');
    },
  });
}

export function useUpdateTermBreak() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({
      breakId,
      updates,
    }: {
      breakId: string;
      updates: Partial<CreateTermBreakData>;
    }) => api.updateTermBreak(breakId, updates),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['current-academic-year'] });
      toast.success('Term break updated successfully');
    },
    onError: (error: Error) => {
      toast.error(error.message || 'Failed to update term break');
    },
  });
}

export function useDeleteTermBreak() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (breakId: string) => api.deleteTermBreak(breakId),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['current-academic-year'] });
      toast.success('Term break deleted successfully');
    },
    onError: (error: Error) => {
      toast.error(error.message || 'Failed to delete term break');
    },
  });
}

export function useCreateAcademicYear() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({
      yearName,
      startDate,
      endDate,
    }: {
      yearName: string;
      startDate: string;
      endDate: string;
    }) => api.createAcademicYear(yearName, startDate, endDate),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['current-academic-year'] });
      toast.success('Academic year created successfully');
    },
    onError: (error: Error) => {
      toast.error(error.message || 'Failed to create academic year');
    },
  });
}

export function useArchiveAcademicYear() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (yearId: string) => api.archiveAcademicYear(yearId),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['current-academic-year'] });
      toast.success('Academic year archived successfully');
    },
    onError: (error: Error) => {
      toast.error(error.message || 'Failed to archive academic year');
    },
  });
}
