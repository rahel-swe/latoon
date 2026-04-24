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

interface LocationDialogProps {
   open?: boolean;
   onOpenChange?: (open: boolean) => void;
   onUpdate?: () => void;
   onClear?: () => void;
}

const LocationDialog: React.FC<LocationDialogProps> = ({
   open,
   onOpenChange,
   onUpdate,
   onClear,
}) => {
   const tLocation = useTranslations('Create.locationDialog');
   return (
      <Dialog open={open} onOpenChange={onOpenChange}>
         <DialogContent className="sm:max-w-lg">
            <DialogHeader>
               <DialogTitle>{tLocation('title')}</DialogTitle>
               <DialogDescription>{tLocation('description')}</DialogDescription>
            </DialogHeader>

            <DialogFooter>
               <DialogClose asChild>
                  <Button variant="default" onClick={onUpdate}>
                     {tLocation('edit')}
                  </Button>
               </DialogClose>
               <DialogClose asChild>
                  <Button variant="destructive" onClick={onClear}>
                     {tLocation('clear')}
                  </Button>
               </DialogClose>
            </DialogFooter>
         </DialogContent>
      </Dialog>
   );
};

export default LocationDialog;
