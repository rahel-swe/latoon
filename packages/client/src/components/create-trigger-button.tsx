'use client';

import { Button } from '@latoon/ui/components/button';
import { cn } from '@latoon/ui/lib/utils';
import { Plus } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { forwardRef } from 'react';

type CreateTriggerButtonProps = React.ComponentPropsWithoutRef<typeof Button>;

const CreateTriggerButton = forwardRef<
   HTMLButtonElement,
   CreateTriggerButtonProps
>(({ className, ...props }, ref) => {
   const tCommon = useTranslations('Common');

   return (
      <Button
         ref={ref}
         variant="outline"
         size={'icon-lg'}
         className={cn('shrink-0 size-13.5 sm:size-11 rounded-full', className)}
         {...props}
      >
         {/* {children ?? tCommon("create")} */}
         <Plus className="size-5" />
      </Button>
   );
});

CreateTriggerButton.displayName = 'TriggerCreateButton';

export default CreateTriggerButton;
