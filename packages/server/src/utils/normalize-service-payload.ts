import type { ServiceFormType } from '@contracts/shared/types/service-type';

export function normalizeServiceInput(data: Partial<ServiceFormType>) {
   const normalized: Record<string, any> = { ...data };

   // Example future-safe cleanup
   // Remove empty nested objects (like contact.social)
   if (normalized.contact?.social) {
      const social = normalized.contact.social;

      const hasAny = Object.values(social).some(Boolean);
      if (!hasAny) {
         normalized.contact.social = null; // will be unset in repo
      }
   }

   return normalized;
}
