'use client';

import { ImageRole } from '@/src/lib/file/optimize-image';
import { processMedia } from '@/src/lib/file/process-media';
import { AppFile } from '@contracts/shared/types/entities-type';
import { Button } from '@latoon/ui/components/button';
import { toast } from '@latoon/ui/components/sonner';
import { ImageIcon } from 'lucide-react';
import React, { ReactNode, useCallback, useRef } from 'react';

export type Context = 'post' | 'comment';

const maxFileSizeBytes = 6 * 1024 * 1024;

export type MediaPickerProps = {
   disabled: boolean;
   onMediaChange: (media: AppFile[]) => void;
   imageRole?: ImageRole;
   pickerTrigger?: (props: {
      open: () => void;
      disabled: boolean;
   }) => ReactNode;
   accept?: 'image/*,video/*' | 'video/*' | 'image/*';
   multiple?: boolean;
   ariaLabel?: string;
};

const MediaPicker = ({
   onMediaChange,
   disabled,
   pickerTrigger,
   imageRole = 'medium',
   accept = 'image/*,video/*',
   multiple = true,
   ariaLabel = 'Add media',
}: MediaPickerProps) => {
   const inputRef = useRef<HTMLInputElement | null>(null);

   const openPicker = useCallback(() => {
      inputRef.current?.click();
   }, []);

   const handleChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
      const files = e.target.files;

      const { previews, rejected } = await processMedia(
         files,
         imageRole,
         maxFileSizeBytes
      );

      if (rejected.length)
         toast.error(`${rejected.length} file(s) exceed size limit`);

      if (!rejected.length && !previews.length) {
         toast.error('No valid files selected');
         return;
      }

      onMediaChange(previews);
      e.target.value = '';
   };

   return (
      <>
         <input
            ref={inputRef}
            type="file"
            accept={accept}
            multiple={multiple}
            hidden
            onChange={handleChange}
         />

         {pickerTrigger ? (
            // eslint-disable-next-line react-hooks/refs
            pickerTrigger({
               open: openPicker,
               disabled,
            })
         ) : (
            <Button
               variant="outline"
               size="icon-sm"
               onClick={openPicker}
               disabled={disabled}
               aria-label={ariaLabel}
            >
               <ImageIcon />
            </Button>
         )}
      </>
   );
};

export default MediaPicker;
