import { createClient } from '@supabase/supabase-js';

const supabaseUrl =
  process.env.NEXT_PUBLIC_SUPABASE_URL || 'https://placeholder.supabase.co';
const supabaseAnonKey =
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || 'placeholder-anon-key';

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

export async function uploadMedia(
  file: File
): Promise<{ url: string; mediaType: 'image' | 'video' } | null> {
  const fileExt = file.name.split('.').pop()?.toLowerCase() || 'bin';
  const isVideo =
    file.type.startsWith('video/') ||
    ['mp4', 'webm', 'ogg', 'mov'].includes(fileExt);

  const fileName = `${Date.now()}-${Math.random().toString(36).substring(2)}.${fileExt}`; const filePath = `uploads/${fileName}`;

  const { error } = await supabase.storage
    .from('printex-media')
    .upload(filePath, file);

  if (error) {
    console.error('Upload error:', error.message);
    return null;
  }

  const { data } = supabase.storage.from('printex-media').getPublicUrl(filePath);
  return {
    url: data.publicUrl,
    mediaType: isVideo ? 'video' : 'image',
  };
}

export async function uploadImage(file: File): Promise<string | null> {
  const res = await uploadMedia(file);
  return res ? res.url : null;
}