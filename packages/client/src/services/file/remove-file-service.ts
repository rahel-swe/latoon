import { supabaseClient } from '@/src/lib/supabase-client';

type RemoveFilesResult = {
   success: boolean;
   removedKeys: string[];
   error?: string;
};

export const removeFilesFromSupabase = async (
   bucket: string,
   filesKeys: string[]
): Promise<RemoveFilesResult> => {
   const validKeys = filesKeys.filter(Boolean);

   if (validKeys.length === 0) {
      return {
         success: false,
         removedKeys: [],
         error: 'No valid file keys provided',
      };
   }

   try {
      const { data, error } = await supabaseClient.storage
         .from(bucket)
         .remove(validKeys);

      if (error)
         return {
            success: false,
            removedKeys: [],
            error: error.message,
         };

      if (!data || data.length === 0)
         return {
            success: false,
            removedKeys: [],
            error: 'No files were removed',
         };

      return {
         success: true,
         removedKeys: data?.map((f) => f.name) || [],
      };
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
   } catch (err: any) {
      return {
         success: false,
         removedKeys: [],
         error: err.message || 'Unexpected error during file removal',
      };
   }
};
