'use client';

import { Button } from '@latoon/ui/components/button';
import { cn } from '@latoon/ui/lib/utils';
import { ChevronLeft } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { useBProgressRouter } from '../hooks/use-bprogress-router';

type PageNavigationHeaderProps = {
   className?: string;
   title?: string;
   titleClassName?: string;
   showBackButton?: boolean;
   backButtonClassName?: string;
};

const PageNavigationHeader = ({
   className,
   title,
   titleClassName,
   showBackButton = true,
   backButtonClassName,
}: PageNavigationHeaderProps) => {
   const router = useBProgressRouter();
   const tCommon = useTranslations('Common');

   return (
      <header
         className={cn(
            'flex items-center justify-between px-4 py-4 sm:py-0',
            className
         )}
      >
         {showBackButton && (
            <Button
               variant="secondary"
               size="lg"
               className={cn(
                  'cursor-pointer rounded-full',
                  backButtonClassName
               )}
               onClick={() => router.back()}
            >
               <ChevronLeft className="size-5 rtl:rotate-180" />
               {tCommon('back')}
            </Button>
         )}
         {title && (
            <h4 className={cn('text-2xl font-semibold', titleClassName)}>
               {title}
            </h4>
         )}
      </header>
   );
};

export default PageNavigationHeader;
