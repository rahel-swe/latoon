'use client';

import Image from 'next/image';

import type { Post } from '@contracts/shared/types/post-type';
import {
   Carousel,
   CarouselContent,
   CarouselItem,
   type CarouselApi,
} from '@latoon/ui/components/carousel';
import { useDirection } from '@latoon/ui/components/direction';
import { cn } from '@latoon/ui/lib/utils';
import { useEffect, useState } from 'react';

const MediaCarousel = ({
   media,
   className,
}: {
   media: Post['media'];
   className?: string;
}) => {
   const [api, setApi] = useState<CarouselApi>();
   const [current, setCurrent] = useState(0);

   const direction = useDirection();

   useEffect(() => {
      if (!api) return;

      // eslint-disable-next-line react-hooks/set-state-in-effect
      setCurrent(api.selectedScrollSnap());
      api.on('select', () => setCurrent(api.selectedScrollSnap()));
   }, [api]);

   if (!media?.length) return null;

   const count = media.length;

   return (
      <div className={cn('mx-auto w-full relative', className)}>
         <Carousel
            setApi={setApi}
            className="w-auto"
            opts={{
               axis: 'x',
               direction: direction === 'rtl' ? 'rtl' : 'ltr',
            }}
         >
            <CarouselContent>
               {media.map((file) => (
                  <CarouselItem
                     key={file.key}
                     className="flex justify-center items-center"
                  >
                     <div className="max-h-screen max-w-full flex justify-center items-center">
                        {file.type === 'image' ? (
                           <Image
                              src={file.url}
                              alt="post media"
                              width={1200}
                              height={800}
                              style={{ objectFit: 'contain' }}
                              placeholder="empty"
                              loading="lazy"
                              className="h-auto w-auto max-h-[calc(100dvh-5rem)] max-w-full object-contain rounded-sm"
                              sizes="(max-width: 768px) 100vw, 600px"
                              priority={false}
                           />
                        ) : (
                           <video
                              src={file.url}
                              controls
                              className="h-auto w-auto max-h-screen max-w-full object-contain rounded-sm"
                           />
                        )}
                     </div>
                  </CarouselItem>
               ))}
            </CarouselContent>
         </Carousel>

         {count > 1 && (
            <div className="w-min mx-auto flex items-center justify-center gap-2 mt-4">
               {media.map((item, index) => (
                  <button
                     key={index}
                     onClick={() => api?.scrollTo(index)}
                     className={cn(
                        'relative h-10 w-8 rounded-[8px] overflow-hidden border transition hover:scale-115 focus:ring-ring opacity-50',
                        current === index && ' opacity-100 scale-115'
                     )}
                  >
                     <Image
                        src={item.url}
                        alt={`Media ${index + 1}`}
                        fill
                        className="object-cover"
                        sizes="32px"
                        priority={false}
                     />
                  </button>
               ))}
            </div>
         )}
      </div>
   );
};

export default MediaCarousel;
