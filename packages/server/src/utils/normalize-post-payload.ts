import type { PostFormType } from '@contracts/shared/types/post-type';

export function normalizePostInput(data: Partial<PostFormType>) {
   const normalized = { ...data };

   if (normalized.event === false) {
      delete normalized.type;
      delete normalized.status;
   }

   return normalized;
}
