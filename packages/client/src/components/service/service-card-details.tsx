'use client';

import { ServiceCategoryType } from '@contracts/shared/types/service-type';
import { Globe2, MapPin, Timer } from 'lucide-react';
import LocaleAwareTextContent from '../locale-aware-text-content';
import ServiceCategoryBadge from './service-category-badge';
import ServiceMetaItem from './service-meta-item';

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
   return (
      <div className="flex flex-col justify-between gap-y-2">
         <ServiceCategoryBadge category={category} />

         <LocaleAwareTextContent
            text={name}
            shouldExpandable={false}
            className="text-2xl line-clamp-1"
         />

         <LocaleAwareTextContent
            text={description}
            shouldExpandable={false}
            className="line-clamp-2"
         />

         {address && <ServiceMetaItem icon={MapPin} text={address} />}

         {availability && <ServiceMetaItem icon={Timer} text={availability} />}

         {coverageArea && <ServiceMetaItem icon={Globe2} text={coverageArea} />}
      </div>
   );
};
export default ServiceCardDetails;
