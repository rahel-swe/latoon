'use client';

import { SERVICE_CATEGORY_BY_KEY } from '@/src/constants/service-categories-options';
import { ServiceCategoryType } from '@contracts/shared/types/service-type';
import { Badge } from '@latoon/ui/components/badge';
import { cn } from '@latoon/ui/lib/utils';
import { Globe2, MapPin, Timer } from 'lucide-react';
import { useTranslations } from 'next-intl';
import LocaleAwareTextContent from '../locale-aware-text-content';

interface ServiceCardDetailsProps {
   name: string;
   description: string;
   address?: string;
   availability?: string;
   category: ServiceCategoryType;
   coverageArea?: string;
}

const ServiceCardDetails = ({
   category,
   name,
   description,
   address,
   availability,
   coverageArea,
}: ServiceCardDetailsProps) => {
   const tCategories = useTranslations('Create.ServiceForm.categories');
   const { icon: Icon, color } = SERVICE_CATEGORY_BY_KEY[category];

   return (
      <div className="flex flex-col justify-between gap-y-2">
         <Badge
            className={cn('h-min bg-input/70 text-muted-foreground py-1')}
            variant="ghost"
         >
            {tCategories(category)}
            {Icon && <Icon className={color} />}
         </Badge>

         <h1 className="text-2xl line-clamp-1">{name}</h1>

         <LocaleAwareTextContent
            text={description}
            shouldExpandable={false}
            className="line-clamp-2"
         />

         {address && (
            <div className="flex items-center gap-1 text-xs">
               <MapPin className="size-4.5" />
               <span className="line-clamp-1 text-muted-foreground">
                  {address}
               </span>
            </div>
         )}

         {availability && (
            <div className="flex items-center gap-1 text-xs">
               <Timer className="size-4.5" />
               <span className="line-clamp-1 text-muted-foreground">
                  {availability}
               </span>
            </div>
         )}

         {coverageArea && (
            <div className="flex items-center gap-1 text-xs">
               <Globe2 className="size-4.5" />
               <span className="line-clamp-1 text-muted-foreground">
                  {coverageArea}
               </span>
            </div>
         )}
      </div>
   );
};
export default ServiceCardDetails;
