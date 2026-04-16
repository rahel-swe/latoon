'use client';

import type { AppFile } from '@contracts/shared/types/entities-type';
import { Button } from '@latoon/ui/components/button';
import { cn } from '@latoon/ui/lib/utils';
import { X } from 'lucide-react';
import Image from 'next/image';

const MediaPreviewList = ({
   isSubmitting,
   className,
   mediaFiles,
   onRemove,
}: {
   isSubmitting: boolean;
   className?: string;
   mediaFiles: AppFile[];
   onRemove: (index: number, key?: string) => void;
}) => {
   if (!mediaFiles.length) return null;

   const handleRemove = (file: AppFile) => {
      // Only revoke blob URLs
      if (file.url.startsWith('blob:')) URL.revokeObjectURL(file.url);

      const index = mediaFiles.findIndex((f) => f.key === file.key);
      if (index === -1) return;

      if (file.url.startsWith('blob:')) {
         // New file → remove by index
         onRemove(index); // key not needed
      } else
         // Existing file → remove by storage key
         onRemove(index, file.key);
   };

   const isMediaOne = mediaFiles.length === 1;

   return (
      <div className={cn('w-full', className)}>
         {mediaFiles.length > 0 && (
            <div className="flex items-center gap-2 px-2 pb-2 overflow-x-auto w-full min-w-0 app-scrollbar-style scrollbar-h-1">
               {mediaFiles.map((m) => (
                  <div
                     key={m.key}
                     className={cn(
                        'relative group rounded-lg shrink-0 ',
                        isMediaOne ? 'w-full' : 'w-50'
                     )}
                  >
                     {m.type === 'image' ? (
                        <Image
                           src={m.url}
                           alt="uploaded preview"
                           width={1200}
                           height={800}
                           className={cn(
                              'w-full object-cover rounded-lg',
                              isMediaOne ? 'h-auto' : 'max-h-45'
                           )}
                           sizes="(max-width: 768px) 100vw, 600px"
                        />
                     ) : m.type === 'video' ? (
                        <video
                           src={m.url}
                           controls
                           className={cn(
                              'w-full rounded-lg bg-black',
                              isMediaOne ? 'h-auto' : 'aspect-video'
                           )}
                        />
                     ) : null}

                     <Button
                        size="icon"
                        variant="secondary"
                        aria-label={`Remove ${m.type}`}
                        onClick={() => handleRemove(m)}
                        className="absolute bg-secondary/70 top-2 right-2 cursor-pointer"
                        disabled={isSubmitting}
                     >
                        <X />
                     </Button>
                  </div>
               ))}
            </div>
         )}
      </div>
   );
};

export default MediaPreviewList;
