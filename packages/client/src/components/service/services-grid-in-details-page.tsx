'use client';

import ServicesGrid from '@/src/app/[locale]/(app)/service/page';
import { useMediaQuery } from '@/src/hooks/use-media-query';

const ServicesGridInDetailsPage = () => {
   const isMobile = useMediaQuery('(max-width:48rem)');

   if (isMobile) return null;

   return (
      <ServicesGrid
         scrollContainerClassName={'scrollbar-none'}
         className={'hidden md:grid md:grid-cols-1 lg:grid-cols-2 pe-1'}
      />
   );
};

export default ServicesGridInDetailsPage;
