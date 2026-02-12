import { supabaseClient } from '@/src/lib/supabase-client';

export const removeFilesFromSupabase = async (
  bucket: string,
  filesKeys: string[],
) => {
  if (!filesKeys || filesKeys.length === 0) return;

  await supabaseClient.storage.from(bucket).remove(filesKeys);
};
