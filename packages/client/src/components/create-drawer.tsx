import {
   Drawer,
   DrawerContent,
   DrawerDescription,
   DrawerFooter,
   DrawerHeader,
   DrawerTitle,
   DrawerTrigger,
} from '@latoon/ui/components/drawer';
import Link from 'next/link';

import { CREATE_ITEMS, CreateType } from '@/src/constants/create-items';
import { ItemGroup } from '@latoon/ui/components/item';
import { useTranslations } from 'next-intl';
import CreateItem from './create-item';
import DrawerCloseButton from './drawer-close-button';
import CreateTriggerButton, {
   CreateTriggerProps,
} from './create-trigger-button';

type CreateDrawerProps = {
   open: boolean;
   onOpenChange: (open: boolean) => void;
   onItemClick: (type: CreateType) => void;
} & CreateTriggerProps;

export function CreateDrawer({
   open,
   onItemClick,
   onOpenChange,
   showTitle,
}: CreateDrawerProps) {
   const tCommon = useTranslations('Common');
   const tCreate = useTranslations('Create.CreateItem');

   return (
      <Drawer open={open} onOpenChange={onOpenChange}>
         <DrawerTrigger asChild>
            <CreateTriggerButton showTitle={showTitle} />
         </DrawerTrigger>
         <DrawerContent>
            <DrawerHeader>
               <DrawerTitle>{tCommon('create')}</DrawerTitle>

               <DrawerDescription>{tCreate('description')}</DrawerDescription>
            </DrawerHeader>

            <ItemGroup className="flex  flex-row justify-around gap-0">
               {CREATE_ITEMS.map(({ icon, href, type }) => (
                  <Link
                     href={href}
                     key={type}
                     onClick={() => onItemClick(type)}
                  >
                     <CreateItem icon={icon} type={type} />
                  </Link>
               ))}
            </ItemGroup>
            <DrawerFooter>
               <DrawerCloseButton />
            </DrawerFooter>
         </DrawerContent>
      </Drawer>
   );
}
