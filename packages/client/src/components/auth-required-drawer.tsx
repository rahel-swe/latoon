import type { ReactNode } from 'react';
import {
   Drawer,
   DrawerContent,
   DrawerDescription,
   DrawerFooter,
   DrawerHeader,
   DrawerTitle,
   DrawerTrigger,
} from '@latoon/ui/components/drawer';
import { useTranslations } from 'next-intl';
import AuthProvidersButtons from './auth-providers-buttons';
import DrawerCloseButton from './drawer-close-button';

type AuthRequiredDrawerProps = {
   open: boolean;
   onOpenChange: (open: boolean) => void;
   title?: string;
   description?: string;
   trigger?: ReactNode;
};

const AuthRequiredDrawer = ({
   open,
   onOpenChange,
   title,
   description,
   trigger,
}: AuthRequiredDrawerProps) => {
   const tRequired = useTranslations('Auth.required');

   return (
      <Drawer open={open} onOpenChange={onOpenChange}>
         {trigger ? <DrawerTrigger asChild>{trigger}</DrawerTrigger> : null}
         <DrawerContent className="max-w-lg mx-auto">
            <DrawerHeader>
               <DrawerTitle>{title ?? tRequired('title')}</DrawerTitle>
               <DrawerDescription>
                  {description ?? tRequired('description')}
               </DrawerDescription>
            </DrawerHeader>
            <AuthProvidersButtons className={'mx-auto'} />
            <DrawerFooter>
               <DrawerCloseButton />
            </DrawerFooter>
         </DrawerContent>
      </Drawer>
   );
};

export default AuthRequiredDrawer;
