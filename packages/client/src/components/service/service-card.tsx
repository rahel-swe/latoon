'use client';

import type { Service } from '@contracts/shared/types/service-type';
import { Card, CardContent } from '@latoon/ui/components/card';
import ServiceCardDetails from './service-card-details';
import ServiceCardFooter from './service-card-footer';
import ServiceCardThumbnail from './service-card-thumbnail';

const ServiceCard = ({ service }: { service: Service }) => {
   const {
      _id,
      name,
      category,
      address,
      thumbnail,
      description,
      availability,
      coverageArea,
      author,
   } = service;

   return (
      <Card className="relative p-2 shadow-none gap-y-4">
         <div className="">
            <ServiceCardThumbnail
               thumbnail={thumbnail}
               name={name}
               category={category}
            />
         </div>

         <CardContent className="relative z-10 flex flex-col justify-between h-full px-5">
            <ServiceCardDetails
               name={name}
               description={description}
               address={address}
               availability={availability}
               coverageArea={coverageArea}
               category={category}
            />

            <ServiceCardFooter
               serviceId={_id}
               authorId={author._id}
               thumbnailKey={thumbnail?.key}
            />
         </CardContent>
      </Card>
   );
};

export default ServiceCard;
