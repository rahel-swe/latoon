import {
   Dialog,
   DialogContent,
   DialogDescription,
   DialogHeader,
   DialogTitle,
   DialogTrigger,
} from '@latoon/ui/components/dialog';
import Link from 'next/link';

import { ItemGroup } from '@latoon/ui/components/item';
import { CREATE_ITEMS, CreateType } from '@/src/constants/create-items';
import CreateItem from './create-item';
import { useTranslations } from 'next-intl';
import CreateTriggerButton, {
   CreateTriggerProps,
} from './create-trigger-button';

type CreateDialogProps = {
   open: boolean;
   onOpenChange: (open: boolean) => void;
   onItemClick: (type: CreateType) => void;
} & CreateTriggerProps;

const CreateDialog = ({
   open,
   onOpenChange,
   onItemClick,
   showTitle,
}: CreateDialogProps) => {
   const tCommon = useTranslations('Common');
   const tCreate = useTranslations('Create.CreateItem');

   return (
      <Dialog open={open} onOpenChange={onOpenChange}>
         <DialogTrigger asChild>
            <CreateTriggerButton showTitle={showTitle} />
         </DialogTrigger>
         <DialogContent className="sm:max-w-xl">
            <DialogHeader>
               <DialogTitle>{tCommon('create')}</DialogTitle>
               <DialogDescription>{tCreate('description')}</DialogDescription>
            </DialogHeader>

            <ItemGroup className="px-4 gap-3 grid grid-cols-2 grid-rows-2">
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
         </DialogContent>
      </Dialog>
   );
};
export default CreateDialog;
