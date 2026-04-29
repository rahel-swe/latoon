'use client';

import {
   Dialog,
   DialogContent,
   DialogHeader,
   DialogTitle,
   DialogDescription,
   DialogFooter,
   DialogClose,
} from '@latoon/ui/components/dialog';
import { Button } from '@latoon/ui/components/button';
import { useTranslations } from 'next-intl';

interface DeleteResourceDialogProps {
   entity: 'post' | 'service'; // e.g. "service", "post", "document"
   open: boolean;
   onOpenChange: (open: boolean) => void;
   onConfirm: () => void;
}

const DeleteResourceDialog = ({
   entity,
   open,
   onOpenChange,
   onConfirm,
}: DeleteResourceDialogProps) => {
   const tEntity = useTranslations(`Dialogs.delete.${entity}`);
   const tCommon = useTranslations('Common');

   return (
      <Dialog open={open} onOpenChange={onOpenChange}>
         <DialogContent className="sm:max-w-lg">
            <DialogHeader>
               <DialogTitle>{tEntity('title')}</DialogTitle>
               <DialogDescription>{tEntity('description')}</DialogDescription>
            </DialogHeader>

            <DialogFooter>
               <DialogClose asChild>
                  <Button variant="default">{tCommon('cancel')}</Button>
               </DialogClose>
               <DialogClose asChild>
                  <Button variant="destructive" onClick={onConfirm}>
                     {tCommon('delete')}
                  </Button>
               </DialogClose>
            </DialogFooter>
         </DialogContent>
      </Dialog>
   );
};

export default DeleteResourceDialog;
