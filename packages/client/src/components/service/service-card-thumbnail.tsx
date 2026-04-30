// components/service/service-card-thumbnail.tsx
'use client';

import { SERVICE_CATEGORY_BY_KEY } from '@/src/constants/service-categories-options';
import { ServiceCategoryType } from '@contracts/shared/types/service-type';
import { cn } from '@latoon/ui/lib/utils';
import Image from 'next/image';

interface ServiceCardThumbnailProps {
   thumbnail?: { url: string };
   name: string;
   category: ServiceCategoryType;
}

const ServiceCardThumbnail = ({
   thumbnail,
   name,
   category,
}: ServiceCardThumbnailProps) => {
   const { bgColor, icon: Icon } = SERVICE_CATEGORY_BY_KEY[category];

   if (thumbnail?.url) {
      return (
         <Image
            src={thumbnail.url}
            width={1200}
            height={600}
            alt={name}
            className={cn('w-full max-h-50 object-cover rounded-2xl')}
         />
      );
   }

   if (Icon) {
      return (
         <div
            className={cn(
               'rounded-3xl bg-background h-50 grid place-items-center',
               bgColor
            )}
         >
            <Icon className="size-14 mx-auto" />
         </div>
      );
   }

   return null;
};

export default ServiceCardThumbnail;
