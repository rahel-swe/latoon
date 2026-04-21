'use client';

import { AppFile } from '@contracts/shared/types/entities-type';
import { AspectRatio } from '@latoon/ui/components/aspect-ratio';
import Image from 'next/image';
import { useState } from 'react';
import MediaPreviewDialog from '../media-preview-dialog';

const PostMediaGrid = ({ media }: { media?: AppFile[] }) => {
   const [open, setOpen] = useState(false);

   if (!media?.length) return null;

   const count = media.length;
   const visibleMedia = count > 4 ? media.slice(0, 4) : media;

   return (
      <div className="w-full rounded-2xl overflow-hidden">
         <MediaPreviewDialog open={open} onOpenChange={setOpen} media={media} />

         {/* Grid system */}
         <div
            className={
               count === 1
                  ? 'grid grid-cols-1'
                  : count === 2
                    ? 'grid grid-cols-2 gap-1'
                    : count === 3
                      ? 'grid grid-cols-2 gap-1'
                      : 'grid grid-cols-2 gap-1'
            }
         >
            {visibleMedia.map((file, index) => {
               const isLastWithMore =
                  count > 4 && index === visibleMedia.length - 1;

               // For 3 items: first spans both columns
               // Explicit placement for 3 items
               const threeLayout =
                  count === 3 && index === 0
                     ? 'col-span-2' // hero spans both columns in row 1
                     : '';

               return (
                  <div
                     key={file.key}
                     className={`relative ${threeLayout}`}
                     data-prevent-post-navigation="true"
                     onClick={(e) => {
                        e.stopPropagation();
                        setOpen(true);
                     }}
                  >
                     {count === 1 ? (
                        <div className="relative w-full overflow-hidden max-h-screen">
                           {file.type === 'image' ? (
                              <Image
                                 src={file.url}
                                 alt="post media"
                                 width={1200}
                                 height={800}
                                 className="w-full h-auto object-contain cursor-pointer"
                                 sizes="(max-width: 768px) 100vw, 600px"
                              />
                           ) : (
                              <video
                                 src={file.url}
                                 controls
                                 className="w-full h-auto max-h-screen object-contain cursor-pointer"
                              />
                           )}
                        </div>
                     ) : (
                        <AspectRatio
                           ratio={
                              count === 3 && index === 0
                                 ? 4 / 2
                                 : count === 2
                                   ? 4 / 4
                                   : 4 / 3
                           }
                        >
                           {file.type === 'image' ? (
                              <Image
                                 src={file.url}
                                 alt="post media"
                                 fill
                                 className="object-cover cursor-pointer"
                                 sizes="(max-width: 768px) 100vw, 600px"
                              />
                           ) : (
                              <video
                                 src={file.url}
                                 controls
                                 className="w-full h-full object-cover cursor-pointer"
                              />
                           )}
                        </AspectRatio>
                     )}

                     {/* Overlay for more media */}
                     {isLastWithMore && (
                        <div className="absolute inset-0 flex items-center justify-center bg-black/40">
                           <span className="text-lg font-semibold text-white">
                              +{count - 4}
                           </span>
                        </div>
                     )}
                  </div>
               );
            })}
         </div>
      </div>
   );
};

export default PostMediaGrid;
