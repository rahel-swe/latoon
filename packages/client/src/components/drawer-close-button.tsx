import { Button } from '@latoon/ui/components/button';
import { DrawerClose } from '@latoon/ui/components/drawer';
import { cn } from '@latoon/ui/lib/utils';
import { useTranslations } from 'next-intl';

const DrawerCloseButton = ({
   variant = 'secondary',
   className,
}: {
   variant?:
      | 'link'
      | 'default'
      | 'destructive'
      | 'outline'
      | 'secondary'
      | 'ghost';
   className?: string;
}) => {
   const tCommon = useTranslations('Common');

   return (
      <DrawerClose className={cn('w-min mx-auto', className)} asChild>
         <Button variant={variant} className={'rtl:font-arb'}>
            {tCommon('close')}
         </Button>
      </DrawerClose>
   );
};

export default DrawerCloseButton;
