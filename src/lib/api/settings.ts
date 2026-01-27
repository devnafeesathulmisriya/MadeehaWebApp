// // src/lib/api/settings.ts

// import { supabase } from '../../lib/supabaseClient';
// import type {
//   UserProfile,
//   NotificationPreferences,
//   AcademySettings,
//   AcademicYear,
//   UpdateProfileData,
//   UpdateNotificationData,
//   CreateTermBreakData,
//   TermBreak,
// } from '../../types/settings';

// // =====================================================
// // PROFILE API
// // =====================================================

// export async function getUserProfile(userId?: string): Promise<UserProfile> {
//   const { data, error } = await supabase.rpc('get_user_full_profile', {
//     p_user_id: userId || undefined,
//   });

//   if (error) throw new Error(`Failed to fetch profile: ${error.message}`);
//   if (!data) throw new Error('Profile not found');

//   return data as UserProfile;
// }

// export async function updateUserProfile(
//   updates: UpdateProfileData
// ): Promise<UserProfile> {
//   const { data, error } = await supabase.rpc('update_user_profile', {
//     p_name: updates.name || null,
//     p_email: updates.email || null,
//     p_phone: updates.phone || null,
//     p_avatar_url: updates.avatar_url || null,
//   });

//   if (error) throw new Error(`Failed to update profile: ${error.message}`);
//   if (!data) throw new Error('Update failed');

//   return data as UserProfile;
// }

// export async function uploadAvatar(file: File, userId: string): Promise<string> {
//   const fileExt = file.name.split('.').pop();
//   const fileName = `${userId}/avatar.${fileExt}`;

//   // Upload file to storage
//   const { error: uploadError } = await supabase.storage
//     .from('avatars')
//     .upload(fileName, file, {
//       upsert: true,
//       contentType: file.type,
//     });

//   if (uploadError) {
//     throw new Error(`Failed to upload avatar: ${uploadError.message}`);
//   }

//   // Get public URL
//   const {
//     data: { publicUrl },
//   } = supabase.storage.from('avatars').getPublicUrl(fileName);

//   return publicUrl;
// }

// export async function changePassword(
//   currentPassword: string,
//   newPassword: string
// ): Promise<void> {
//   // First verify current password by attempting to sign in
//   const {
//     data: { user },
//   } = await supabase.auth.getUser();

//   if (!user?.email) throw new Error('No user found');

//   // Verify current password
//   const { error: signInError } = await supabase.auth.signInWithPassword({
//     email: user.email,
//     password: currentPassword,
//   });

//   if (signInError) {
//     throw new Error('Current password is incorrect');
//   }

//   // Update password
//   const { error: updateError } = await supabase.auth.updateUser({
//     password: newPassword,
//   });

//   if (updateError) {
//     throw new Error(`Failed to update password: ${updateError.message}`);
//   }

//   // Log password change
//   await supabase.rpc('log_password_change', {
//     p_user_id: user.id,
//     p_ip_address: null,
//     p_user_agent: navigator.userAgent,
//   });
// }

// // =====================================================
// // NOTIFICATION PREFERENCES API
// // =====================================================

// export async function getNotificationPreferences(): Promise<NotificationPreferences> {
//   const { data, error } = await supabase.rpc('get_notification_preferences');

//   if (error) {
//     throw new Error(`Failed to fetch preferences: ${error.message}`);
//   }
//   if (!data) throw new Error('Preferences not found');

//   return data as NotificationPreferences;
// }

// export async function updateNotificationPreferences(
//   updates: UpdateNotificationData
// ): Promise<NotificationPreferences> {
//   const { data, error } = await supabase.rpc('update_notification_preferences', {
//     p_email_notifications: updates.email_notifications ?? null,
//     p_new_enrollment_alerts: updates.new_enrollment_alerts ?? null,
//     p_payment_notifications: updates.payment_notifications ?? null,
//     p_course_completion_alerts: updates.course_completion_alerts ?? null,
//     p_weekly_reports: updates.weekly_reports ?? null,
//     p_event_reminders: updates.event_reminders ?? null,
//     p_in_app_notifications: updates.in_app_notifications ?? null,
//   });

//   if (error) {
//     throw new Error(`Failed to update preferences: ${error.message}`);
//   }
//   if (!data) throw new Error('Update failed');

//   return data as NotificationPreferences;
// }

// // =====================================================
// // ACADEMY SETTINGS API
// // =====================================================

// export async function getAcademySettings(): Promise<AcademySettings> {
//   const { data, error } = await supabase.rpc('get_academy_settings');

//   if (error) {
//     throw new Error(`Failed to fetch academy settings: ${error.message}`);
//   }

//   return (data || {}) as AcademySettings;
// }

// export async function uploadAcademyLogo(file: File): Promise<string> {
//   const fileExt = file.name.split('.').pop();
//   const fileName = `branding/logo.${fileExt}`;

//   // Upload file to storage
//   const { error: uploadError } = await supabase.storage
//     .from('academy-assets')
//     .upload(fileName, file, {
//       upsert: true,
//       contentType: file.type,
//     });

//   if (uploadError) {
//     throw new Error(`Failed to upload logo: ${uploadError.message}`);
//   }

//   // Get public URL
//   const {
//     data: { publicUrl },
//   } = supabase.storage.from('academy-assets').getPublicUrl(fileName);

//   return publicUrl;
// }

// export async function updateAcademyLogo(logoUrl: string): Promise<void> {
//   const { error } = await supabase.rpc('update_academy_logo', {
//     p_logo_url: logoUrl,
//   });

//   if (error) {
//     throw new Error(`Failed to update logo: ${error.message}`);
//   }
// }

// // =====================================================
// // ACADEMIC YEAR API
// // =====================================================

// export async function getCurrentAcademicYear(): Promise<AcademicYear | null> {
//   const { data, error } = await supabase.rpc('get_current_academic_year');

//   if (error) {
//     throw new Error(`Failed to fetch academic year: ${error.message}`);
//   }

//   return data as AcademicYear | null;
// }

// export async function createTermBreak(
//   breakData: CreateTermBreakData
// ): Promise<TermBreak> {
//   const { data, error } = await supabase.rpc('create_term_break', {
//     p_academic_year_id: breakData.academic_year_id,
//     p_break_name: breakData.break_name,
//     p_start_date: breakData.start_date,
//     p_end_date: breakData.end_date,
//     p_description: breakData.description || null,
//   });

//   if (error) {
//     throw new Error(`Failed to create term break: ${error.message}`);
//   }
//   if (!data) throw new Error('Create failed');

//   return data as TermBreak;
// }

// export async function updateTermBreak(
//   breakId: string,
//   updates: Partial<CreateTermBreakData>
// ): Promise<void> {
//   const { error } = await supabase
//     .from('term_breaks')
//     .update({
//       break_name: updates.break_name,
//       start_date: updates.start_date,
//       end_date: updates.end_date,
//       description: updates.description,
//       updated_at: new Date().toISOString(),
//     })
//     .eq('id', breakId);

//   if (error) {
//     throw new Error(`Failed to update term break: ${error.message}`);
//   }
// }

// export async function deleteTermBreak(breakId: string): Promise<void> {
//   const { error } = await supabase
//     .from('term_breaks')
//     .delete()
//     .eq('id', breakId);

//   if (error) {
//     throw new Error(`Failed to delete term break: ${error.message}`);
//   }
// }

// export async function createAcademicYear(
//   yearName: string,
//   startDate: string,
//   endDate: string
// ): Promise<void> {
//   const {
//     data: { user },
//   } = await supabase.auth.getUser();

//   if (!user) throw new Error('Not authenticated');

//   const { error } = await supabase.from('academic_years').insert({
//     year_name: yearName,
//     start_date: startDate,
//     end_date: endDate,
//     is_current: true,
//     status: 'active',
//     created_by: user.id,
//   });

//   if (error) {
//     throw new Error(`Failed to create academic year: ${error.message}`);
//   }
// }

// export async function archiveAcademicYear(yearId: string): Promise<void> {
//   const { error } = await supabase
//     .from('academic_years')
//     .update({
//       status: 'archived',
//       is_current: false,
//       updated_at: new Date().toISOString(),
//     })
//     .eq('id', yearId);

//   if (error) {
//     throw new Error(`Failed to archive academic year: ${error.message}`);
//   }
// }
// src/lib/api/settings.ts

import { supabase } from '../../lib/supabaseClient';
import type {
  UserProfile,
  NotificationPreferences,
  AcademySettings,
  AcademicYear,
  UpdateProfileData,
  UpdateNotificationData,
  CreateTermBreakData,
  TermBreak,
} from '../../types/settings';

// =====================================================
// PROFILE API
// =====================================================

export async function getUserProfile(userId?: string): Promise<UserProfile> {
  const { data, error } = await supabase.rpc('get_user_full_profile', {
    p_user_id: userId || undefined,
  });

  if (error) throw new Error(`Failed to fetch profile: ${error.message}`);
  if (!data) throw new Error('Profile not found');

  return data as UserProfile;
}

export async function updateUserProfile(
  updates: UpdateProfileData
): Promise<UserProfile> {
  const { data, error } = await supabase.rpc('update_user_profile', {
    p_name: updates.name || null,
    p_email: updates.email || null,
    p_phone: updates.phone || null,
    p_avatar_url: updates.avatar_url || null,
  });

  if (error) throw new Error(`Failed to update profile: ${error.message}`);
  if (!data) throw new Error('Update failed');

  return data as UserProfile;
}

export async function uploadAvatar(file: File, userId: string): Promise<string> {
  const fileExt = file.name.split('.').pop();
  const fileName = `${userId}/avatar.${fileExt}`;

  // Upload file to storage
  const { error: uploadError } = await supabase.storage
    .from('avatars')
    .upload(fileName, file, {
      upsert: true,
      contentType: file.type,
    });

  if (uploadError) {
    throw new Error(`Failed to upload avatar: ${uploadError.message}`);
  }

  // Get public URL
  const {
    data: { publicUrl },
  } = supabase.storage.from('avatars').getPublicUrl(fileName);

  return publicUrl;
}

export async function changePassword(
  currentPassword: string,
  newPassword: string
): Promise<void> {
  // First verify current password by attempting to sign in
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user?.email) throw new Error('No user found');

  // Verify current password
  const { error: signInError } = await supabase.auth.signInWithPassword({
    email: user.email,
    password: currentPassword,
  });

  if (signInError) {
    throw new Error('Current password is incorrect');
  }

  // Update password
  const { error: updateError } = await supabase.auth.updateUser({
    password: newPassword,
  });

  if (updateError) {
    throw new Error(`Failed to update password: ${updateError.message}`);
  }

  // Log password change
  // Log password change (fire and forget / non-blocking)
  try {
    const { error: logError } = await supabase.rpc('log_password_change', {
      p_user_id: user.id,
      p_ip_address: null,
      p_user_agent: navigator.userAgent,
    });

    if (logError) {
      console.error('Failed to log password change:', logError);
    }
  } catch (err) {
    console.error('Error logging password change:', err);
    // Don't fail the request if logging fails, as password is already verified and changed
  }
}

// =====================================================
// NOTIFICATION PREFERENCES API
// =====================================================

export async function getNotificationPreferences(): Promise<NotificationPreferences> {
  const { data, error } = await supabase.rpc('get_notification_preferences');

  if (error) {
    throw new Error(`Failed to fetch preferences: ${error.message}`);
  }
  if (!data) throw new Error('Preferences not found');

  return data as NotificationPreferences;
}

export async function updateNotificationPreferences(
  updates: UpdateNotificationData
): Promise<NotificationPreferences> {
  const { data, error } = await supabase.rpc('update_notification_preferences', {
    p_email_notifications: updates.email_notifications ?? null,
    p_new_enrollment_alerts: updates.new_enrollment_alerts ?? null,
    p_payment_notifications: updates.payment_notifications ?? null,
    p_course_completion_alerts: updates.course_completion_alerts ?? null,
    p_weekly_reports: updates.weekly_reports ?? null,
    p_event_reminders: updates.event_reminders ?? null,
    p_in_app_notifications: updates.in_app_notifications ?? null,
  });

  if (error) {
    throw new Error(`Failed to update preferences: ${error.message}`);
  }
  if (!data) throw new Error('Update failed');

  return data as NotificationPreferences;
}

// =====================================================
// ACADEMY SETTINGS API (KEY-VALUE STRUCTURE)
// =====================================================

export async function getAcademySettings(): Promise<AcademySettings> {
  const { data, error } = await supabase.rpc('get_academy_settings');

  if (error) {
    throw new Error(`Failed to fetch academy settings: ${error.message}`);
  }

  return (data || {}) as AcademySettings;
}

// Get a specific setting by key from key-value table
export async function getSettingByKey(key: string): Promise<string | null> {
  const { data, error } = await supabase
    .from('academy_settings')
    .select('setting_value')
    .eq('setting_key', key)
    .eq('is_active', true)
    .single();

  if (error) {
    console.error(`Error fetching setting ${key}:`, error);
    return null;
  }

  return data?.setting_value || null;
}

// Get logo URL specifically with cache-busting
export async function getAcademyLogo(): Promise<string | null> {
  const { data, error } = await supabase
    .from('academy_settings')
    .select('setting_value')
    .eq('setting_key', 'logo_url')
    .eq('is_active', true)
    .single();

  if (error || !data) {
    console.error('Error fetching logo:', error);
    return null;
  }

  // Add cache-busting to prevent browser caching
  return `${data.setting_value}?t=${Date.now()}`;
}

// Upload academy logo to storage
export async function uploadAcademyLogo(file: File): Promise<string> {
  const fileExt = file.name.split('.').pop();
  const fileName = `branding/logo.${fileExt}`;

  // Upload file to storage
  const { error: uploadError } = await supabase.storage
    .from('academy-assets')
    .upload(fileName, file, {
      upsert: true,
      contentType: file.type,
    });

  if (uploadError) {
    throw new Error(`Failed to upload logo: ${uploadError.message}`);
  }

  // Get public URL
  const {
    data: { publicUrl },
  } = supabase.storage.from('academy-assets').getPublicUrl(fileName);

  return publicUrl;
}

// Update academy logo URL in key-value table
export async function updateAcademyLogo(logoUrl: string, userId?: string): Promise<void> {
  const { error } = await supabase
    .from('academy_settings')
    .upsert(
      {
        setting_key: 'logo_url',
        setting_value: logoUrl,
        setting_category: 'branding',
        is_active: true,
        updated_by: userId || null,
        updated_at: new Date().toISOString(),
      },
      {
        onConflict: 'setting_key',
      }
    );

  if (error) {
    throw new Error(`Failed to update logo: ${error.message}`);
  }
}

// Update any academy setting in key-value table
export async function updateAcademySetting(
  key: string,
  value: string,
  category: string = 'general',
  userId?: string
): Promise<void> {
  const { error } = await supabase
    .from('academy_settings')
    .upsert(
      {
        setting_key: key,
        setting_value: value,
        setting_category: category,
        is_active: true,
        updated_by: userId || null,
        updated_at: new Date().toISOString(),
      },
      {
        onConflict: 'setting_key',
      }
    );

  if (error) {
    throw new Error(`Failed to update setting: ${error.message}`);
  }
}

// =====================================================
// ACADEMIC YEAR API
// =====================================================

export async function getCurrentAcademicYear(): Promise<AcademicYear | null> {
  const { data, error } = await supabase.rpc('get_current_academic_year');

  if (error) {
    throw new Error(`Failed to fetch academic year: ${error.message}`);
  }

  return data as AcademicYear | null;
}

export async function createTermBreak(
  breakData: CreateTermBreakData
): Promise<TermBreak> {
  const { data, error } = await supabase.rpc('create_term_break', {
    p_academic_year_id: breakData.academic_year_id,
    p_break_name: breakData.break_name,
    p_start_date: breakData.start_date,
    p_end_date: breakData.end_date,
    p_description: breakData.description || null,
  });

  if (error) {
    throw new Error(`Failed to create term break: ${error.message}`);
  }
  if (!data) throw new Error('Create failed');

  return data as TermBreak;
}

export async function updateTermBreak(
  breakId: string,
  updates: Partial<CreateTermBreakData>
): Promise<void> {
  const { error } = await supabase
    .from('term_breaks')
    .update({
      break_name: updates.break_name,
      start_date: updates.start_date,
      end_date: updates.end_date,
      description: updates.description,
      updated_at: new Date().toISOString(),
    })
    .eq('id', breakId);

  if (error) {
    throw new Error(`Failed to update term break: ${error.message}`);
  }
}

export async function deleteTermBreak(breakId: string): Promise<void> {
  const { error } = await supabase
    .from('term_breaks')
    .delete()
    .eq('id', breakId);

  if (error) {
    throw new Error(`Failed to delete term break: ${error.message}`);
  }
}

export async function createAcademicYear(
  yearName: string,
  startDate: string,
  endDate: string
): Promise<void> {
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) throw new Error('Not authenticated');

  const { error } = await supabase.from('academic_years').insert({
    year_name: yearName,
    start_date: startDate,
    end_date: endDate,
    is_current: true,
    status: 'active',
    created_by: user.id,
  });

  if (error) {
    throw new Error(`Failed to create academic year: ${error.message}`);
  }
}

export async function archiveAcademicYear(yearId: string): Promise<void> {
  const { error } = await supabase
    .from('academic_years')
    .update({
      status: 'archived',
      is_current: false,
      updated_at: new Date().toISOString(),
    })
    .eq('id', yearId);

  if (error) {
    throw new Error(`Failed to archive academic year: ${error.message}`);
  }
}
