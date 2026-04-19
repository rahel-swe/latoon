'use client';

import ServiceCard from './service-card';
import { useInfiniteServicesQuery } from '@/src/queries/services-query';
import { useMediaQuery } from '@/src/hooks/use-media-query';
import { useMemo } from 'react';
import PostCardSkeleton from '../skeletons/post-card-skeleton';
import InfiniteScroll from 'react-infinite-scroll-component';
import ServiceCardSkeleton from '../skeletons/service-card-skeleton';

const ServicesGrid = () => {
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
      <InfiniteScroll
         key={isMobile ? 'mobile-scroll' : 'desktop-scroll'}
         dataLength={services.length}
         next={fetchNextPage}
         hasMore={hasNextPage}
         scrollableTarget={
            isMobile ? 'app-scroll-container' : 'services-scroll-container'
         }
         loader={isFetchingNextPage ? <PostCardSkeleton /> : null}
         className="min-w-0 p-4"
      >
         <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            {services.map((service) => (
               <ServiceCard key={service._id} service={service} />
            ))}
         </div>
      </InfiniteScroll>
   );
};
export default ServicesGrid;
