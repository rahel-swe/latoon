'use client';

import { useInfiniteServicesQuery } from '@/src/queries/services-query';
import { useMediaQuery } from '@/src/hooks/use-media-query';
import { useMemo } from 'react';
import InfiniteScroll from 'react-infinite-scroll-component';
import { cn } from '@latoon/ui/lib/utils';
import ServiceCard from '@/src/components/service/service-card';
import PostCardSkeleton from '@/src/components/skeletons/post-card-skeleton';
import ServiceCardSkeleton from '@/src/components/skeletons/service-card-skeleton';

const ServicesGrid = ({
   className,
   scrollContainerClassName,
}: {
   className?: string;
   scrollContainerClassName?: string;
}) => {
   const {
      data,
      isError,
      fetchNextPage,
      error,
      hasNextPage,
      isPending,
      isFetchingNextPage,
   } = useInfiniteServicesQuery();
   const isMobile = useMediaQuery('(max-width:40rem)');

   const services = useMemo(
      () => data?.pages.flatMap((p) => p.data) ?? [],
      [data]
   );

   if (isPending) return <ServiceCardSkeleton className="sm:py-2 p-4" />;

   if (isError)
      return (
         <p className="text-center text-red-400 py-4 text-lg">
            {error?.message}
         </p>
      );

   return (
      <div
         id="services-scroll-container"
         className={cn(
            'sm:h-full sm:min-h-0 sm:overflow-y-auto sm:col-span-3 app-scrollbar-style sm:scrollbar-w-2 pt-page sm:pb-2 mb-10 sm:mb-0',
            scrollContainerClassName
         )}
      >
         <InfiniteScroll
            key={isMobile ? 'mobile-scroll' : 'desktop-scroll'}
            dataLength={services.length}
            next={fetchNextPage}
            hasMore={hasNextPage}
            scrollableTarget={
               isMobile ? 'app-scroll-container' : 'services-scroll-container'
            }
            loader={isFetchingNextPage ? <PostCardSkeleton /> : null}
         >
            <div
               className={cn(
                  'grid md:grid-cols-2 lg:grid-cols-3 gap-4 min-w-0 p-4',
                  className
               )}
            >
               {services.map((service) => (
                  <ServiceCard key={service._id} service={service} />
               ))}
            </div>
         </InfiniteScroll>
      </div>
   );
};
export default ServicesGrid;
