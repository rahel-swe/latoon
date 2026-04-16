export const validateFileSize = (files: File[], maxBytes?: number) => {
   if (!maxBytes) return { valid: files, rejected: [] };

   const valid: File[] = [];
   const rejected: File[] = [];

   for (const file of files) {
      if (file.size > maxBytes) rejected.push(file);
      else valid.push(file);
   }

   return { valid, rejected };
};
