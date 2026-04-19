'use client';

import { cn } from '@latoon/ui/lib/utils';
import { CreateType } from '../constants/create-items';
import { Button } from '@latoon/ui/components/button';
import { Link } from '../i18n/navigation';
import { useTranslations } from 'next-intl';
import { Spinner } from '@latoon/ui/components/spinner';

export type CreateMode = 'new' | 'edit';

const CreateHeader = ({
   type,
   mode,
   commitCreateChanges,
   isSubmitting,
   disabled,
   className,
}: {
   type: CreateType;
   mode: CreateMode;
   disabled?: boolean;
   commitCreateChanges: () => Promise<void>;
   isSubmitting: boolean;
   className?: string;
}) => {
   const tCommon = useTranslations('Common');
   const tCreate = useTranslations('Create');

   const backPath = type === 'post' ? 'feed' : type;

   return (
      <div
         className={cn(
            'px-4 flex items-center justify-between border-b py-4',
            className
         )}
      >
         <Link href={`/${backPath}`}>
            <Button
               variant={'secondary'}
               className="cursor-pointer"
               disabled={isSubmitting}
            >
               {tCommon('cancel')}
            </Button>
         </Link>
         <h2 className="text-2xl text-center font-bold whitespace-nowrap w-min">
            {tCreate(`titles.${type}.${mode}`)}
         </h2>
         <Button
            className=""
            disabled={disabled || isSubmitting}
            onClick={commitCreateChanges}
         >
            {tCreate(`submitButton.${type}`)}
            {isSubmitting && <Spinner strokeWidth={3} />}
         </Button>
      </div>
   );
};

export default CreateHeader;
