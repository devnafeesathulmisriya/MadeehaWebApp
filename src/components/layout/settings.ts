// Add these functions to your src/lib/api/settings.ts file

import { supabase } from '../../lib/supabaseClient';

// ... your existing imports and functions ...

// =====================================================
// ACADEMY SETTINGS FUNCTIONS
// =====================================================

// Get a specific setting by key
export async function getSettingByKey(key: string) {
  const { data, error } = await supabase
    .from('academy_settings')
    .select('*')
    .eq('setting_key', key)
    .eq('is_active', true)
    .single();

  if (error) {
    console.error(`Error fetching setting ${key}:`, error);
    return null;
  }

  return data;
}

// Get all academy settings (converts to object format)
export async function getAcademySettings() {
  const { data, error } = await supabase
    .from('academy_settings')
    .select('*')
    .eq('is_active', true);

  if (error) {
    console.error('Error fetching academy settings:', error);
    return null;
  }

  // Convert array to object for easier access
  const settings: Record<string, any> = {};
  data?.forEach(setting => {
    settings[setting.setting_key] = setting.setting_value;
  });

  // Add cache-busting to logo URL
  if (settings.logo_url) {
    settings.logo_url = `${settings.logo_url}?t=${Date.now()}`;
  }

  return settings;
}

// Get logo URL specifically
export async function getAcademyLogo() {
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

  // Add cache-busting
  return `${data.setting_value}?t=${Date.now()}`;
}

// Upload academy logo
export async function uploadAcademyLogo(file: File): Promise<string> {
  const fileExt = file.name.split('.').pop();
  const fileName = `branding/logo.${fileExt}`;

  // Upload to storage
  const { error: uploadError } = await supabase.storage
    .from('academy-assets')
    .upload(fileName, file, { upsert: true });

  if (uploadError) throw uploadError;

  // Get public URL
  const { data } = supabase.storage
    .from('academy-assets')
    .getPublicUrl(fileName);

  return data.publicUrl;
}

// Update academy logo URL in database (key-value structure)
export async function updateAcademyLogo(logoUrl: string, userId?: string) {
  const { error } = await supabase
    .from('academy_settings')
    .upsert({ 
      setting_key: 'logo_url',
      setting_value: logoUrl,
      setting_category: 'branding',
      is_active: true,
      updated_by: userId || null,
      updated_at: new Date().toISOString()
    }, {
      onConflict: 'setting_key'
    });

  if (error) throw error;
}

// Update any academy setting
export async function updateAcademySetting(
  key: string, 
  value: string, 
  category: string = 'general',
  userId?: string
) {
  const { error } = await supabase
    .from('academy_settings')
    .upsert({
      setting_key: key,
      setting_value: value,
      setting_category: category,
      is_active: true,
      updated_by: userId || null,
      updated_at: new Date().toISOString()
    }, {
      onConflict: 'setting_key'
    });

  if (error) throw error;
}
