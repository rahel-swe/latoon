import { cn } from '@latoon/ui/lib/utils';
import { useTranslations } from 'next-intl';

const AppTitle = ({ className }: { className?: string }) => {
   const t = useTranslations('App');

   return (
      <span
         className={cn(
            'text-gray-900 dark:text-gray-50 tracking-wide text-xl font-semibold self-end uppercase',
            className
         )}
      >
         {t('name')}
      </span>
   );
};

export default AppTitle;
