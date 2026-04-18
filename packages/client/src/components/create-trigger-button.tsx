'use client';

import { Button } from '@latoon/ui/components/button';
import { cn } from '@latoon/ui/lib/utils';
import { Plus } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { forwardRef } from 'react';

export type CreateTriggerProps = { showTitle?: boolean };

type CreateTriggerButtonProps = React.ComponentPropsWithoutRef<typeof Button> &
   CreateTriggerProps;

const CreateTriggerButton = forwardRef<
   HTMLButtonElement,
   CreateTriggerButtonProps
>(({ className, showTitle = false, ...props }, ref) => {
   const tCommon = useTranslations('Common');

   return (
      <Button
         ref={ref}
         variant={'outline'}
         size={'icon-lg'}
         className={cn(
            'shrink-0 size-14 rounded-3xl sm:size-11 sm:rounded-full',
            className
         )}
         {...props}
      >
         <span className="">{showTitle && tCommon('create')}</span>
         <Plus className="size-5" />
      </Button>
   );
});

CreateTriggerButton.displayName = 'TriggerCreateButton';

export default CreateTriggerButton;
