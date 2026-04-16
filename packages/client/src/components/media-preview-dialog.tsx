import {
   Dialog,
   DialogClose,
   DialogContent,
   DialogTitle,
} from '@latoon/ui/components/dialog';

import { AppFile } from '@contracts/shared/types/entities-type';
import { X } from 'lucide-react';
import MediaCarousel from './media-carousel';
import { Button } from '@latoon/ui/components/button';

type MediaPreviewDialogProps = {
   open: boolean;
   media: AppFile[];
   onOpenChange: (open: boolean) => void;
};

const MediaPreviewDialog = ({
   media,
   open,
   onOpenChange,
}: MediaPreviewDialogProps) => {
   return (
      <Dialog
         open={open}
         onOpenChange={onOpenChange}
         data-prevent-post-navigation="true"
      >
         <DialogContent
            showCloseButton={false}
            className="max-w-screen bg-transparent border-0 shadow-none px-2 max-h-dvh h-full sm:max-w-screen md:max-w-screen flex flex-col items-center justify-center"
         >
            <DialogTitle className="hidden">Title</DialogTitle>
            <MediaCarousel
               media={media}
               className="sm:max-w-[70%] lg:max-w-[50%]"
            />
            <DialogClose asChild onClick={(e) => e.stopPropagation()}>
               <Button
                  variant={'outline'}
                  size={'icon-lg'}
                  className="cursor-pointer absolute inset-e-4 top-4 md:inset-e-7 md:top-7 backdrop-blur-lg"
               >
                  <X />
               </Button>
            </DialogClose>
         </DialogContent>
      </Dialog>
   );
};

export default MediaPreviewDialog;
