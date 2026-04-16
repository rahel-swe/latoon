import { useRouter as useNextIntlRouter } from '@/src/i18n/navigation';
import { useRouter } from '@bprogress/next/app';

export const useBProgressRouter = () =>
   useRouter({
      customRouter: useNextIntlRouter,
   });
