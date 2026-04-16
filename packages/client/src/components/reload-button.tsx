'use client';

import { Button } from '@latoon/ui/components/button';
import { RotateCw } from 'lucide-react';
import { useTranslations } from 'next-intl';

const ReloadButton = () => {
   const tCommon = useTranslations('Common');

   return (
      <Button
         onClick={() => window.location.reload()}
         variant="outline"
         className="mx-auto font-normal max-w-52 w-full"
      >
         <RotateCw className="size-5" />
         {tCommon('reload')}
      </Button>
   );
};

export default ReloadButton;
