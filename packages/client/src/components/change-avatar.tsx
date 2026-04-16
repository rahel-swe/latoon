'use client';

import {
   TargetImage,
   useUploadProfileImage,
} from '@/src/hooks/upload/use-upload-avatar';
import { Button } from '@latoon/ui/components/button';
import { toast } from '@latoon/ui/components/sonner';
import { cn } from '@latoon/ui/lib/utils';
import { Camera, X } from 'lucide-react';
import { useEffect, useRef } from 'react';

const ChangeImage = ({
   className,
   target,
}: {
   className?: string;
   target: TargetImage;
}) => {
   const { isUploading, handleUpload, isError, handleRemove } =
      useUploadProfileImage();
   const imageInputRef = useRef<HTMLInputElement | null>(null);

   useEffect(() => {
      if (isError) toast.error('Failed to change avatar, please try again.');
   }, [isError]);

   return (
      <div
         className={cn(
            'absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 flex items-center gap-2',
            className
         )}
      >
         <Button
            variant={'ghost'}
            className="cursor-pointer flex items-center justify-center bg-secondary/60 h-7 w-7 p-1 rounded-xl"
            onClick={() => imageInputRef.current?.click()}
            disabled={isUploading}
         >
            <input
               ref={imageInputRef}
               type="file"
               accept="image/*"
               hidden
               onChange={(e) => handleUpload(e.target.files, target)}
            />

            <Camera className="size-4.5" strokeWidth={2.5} />
         </Button>

         <Button
            variant={'ghost'}
            className="cursor-pointer flex items-center justify-center bg-secondary/60 h-7 w-7 p-1 rounded-[0.5rem]"
            onClick={() => handleRemove(target)}
            disabled={isUploading}
         >
            <X className="size-4.5" strokeWidth={2.5} />
         </Button>
      </div>
   );
};
export default ChangeImage;
