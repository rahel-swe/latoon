'use client';

import Image from 'next/image';

import { AspectRatio } from '@latoon/ui/components/aspect-ratio';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  type CarouselApi,
} from '@latoon/ui/components/carousel';
import { cn } from '@latoon/ui/lib/utils';
import type { Post } from '@contracts/shared/types/post-types';
import { useEffect, useState } from 'react';
import { useDirection } from '@latoon/ui/components/direction';

const PostMediaCarousel = ({ media }: { media: Post['media'] }) => {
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

  const visibleMedia = media.slice(0, 4);
  const count = visibleMedia.length;

  return (
    <div className="mx-auto w-full rounded-md relative">
      <Carousel
        setApi={setApi}
        className="w-full"
        opts={{
          axis: 'x',
          direction: direction === 'rtl' ? 'rtl' : 'ltr',
        }}
      >
        <CarouselContent>
          {visibleMedia.map((file) => (
            <CarouselItem key={file.key} className="basis-full">
              {media.length === 1 ? (
                <div className="relative w-full overflow-hidden rounded-md max-h-150">
                  {file.type === 'image' ? (
                    <Image
                      src={file.url}
                      alt="post media"
                      width={1200}
                      height={800}
                      style={{ objectFit: 'contain' }}
                      placeholder="empty"
                      loading="lazy"
                      className="w-full h-auto object-cover"
                      sizes="(max-width: 768px) 100vw, 600px"
                      priority={false}
                    />
                  ) : (
                    <video
                      src={file.url}
                      controls
                      className="w-full h-auto object-cover rounded-md"
                    />
                  )}
                </div>
              ) : (
                <AspectRatio ratio={4 / 3}>
                  {file.type === 'image' ? (
                    <Image
                      src={file.url}
                      alt="post media"
                      fill
                      className="object-cover rounded-md"
                      sizes="(max-width: 768px) 100vw, 600px"
                    />
                  ) : (
                    <video
                      src={file.url}
                      controls
                      className="w-full h-full object-cover"
                    />
                  )}
                </AspectRatio>
              )}
            </CarouselItem>
          ))}
        </CarouselContent>
      </Carousel>

      {count > 1 && (
        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex items-center justify-center gap-2">
          {Array.from({ length: count }).map((_, index) => (
            <button
              key={index}
              onClick={() => api?.scrollTo(index)}
              className={cn(
                'size-2 rounded-full bg-background/60',
                current === index && 'bg-background',
              )}
            />
          ))}
        </div>
      )}
    </div>
  );
};

export default PostMediaCarousel;
