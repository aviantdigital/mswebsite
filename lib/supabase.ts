import { createClient } from '@supabase/supabase-js';

// These environment variables need to be set in .env.local
const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

// Create a single supabase client for interacting with your database
export const supabase = createClient(
  supabaseUrl || '',
  supabaseAnonKey || ''
);

// Function to upload a file to Supabase storage
export async function uploadFile(file: File, path: string) {
  try {
    // Create a unique file name to avoid collisions
    const fileExt = file.name.split('.').pop();
    const fileName = `${Date.now()}-${Math.random().toString(36).substring(2, 15)}.${fileExt}`;
    const filePath = `${path}/${fileName}`;

    // Upload the file to Supabase storage
    const { data, error } = await supabase.storage
      .from('miamistairs')
      .upload(filePath, file, {
        cacheControl: '3600',
        upsert: false
      });

    if (error) {
      console.error('Supabase upload error:', error);
      throw error;
    }
    
    // Return the file URL
    const { data: { publicUrl } } = supabase.storage
      .from('miamistairs')
      .getPublicUrl(filePath);
      
    return { path: filePath, url: publicUrl };
  } catch (error) {
    console.error('Error uploading file:', error);
    throw error;
  }
} 