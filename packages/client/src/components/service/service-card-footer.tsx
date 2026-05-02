'use client';

import { CardFooter } from '@latoon/ui/components/card';
import ServiceCardAuthorActions from './service-card-author-actions';
import ServiceCardReactions from './service-card-reactions';
import ServiceDetailsButton from './service-details-button';

interface ServiceCardFooterProps {
   serviceId: string;
   authorId: string;
   thumbnailKey?: string;
}

const ServiceCardFooter = ({
   serviceId,
   authorId,
   thumbnailKey,
}: ServiceCardFooterProps) => {
   return (
      <CardFooter className="my-3 justify-between px-0">
         <ServiceCardReactions serviceId={serviceId} />

         <div className="flex items-center gap-x-2">
            <ServiceCardAuthorActions
               serviceId={serviceId}
               authorId={authorId}
               thumbnailKey={thumbnailKey}
            />
            <ServiceDetailsButton serviceId={serviceId} />
         </div>
      </CardFooter>
   );
};

export default ServiceCardFooter;
