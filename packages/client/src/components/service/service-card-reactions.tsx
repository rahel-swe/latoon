import { useServiceFooterSummaryQuery } from '@/src/hooks/use-service-footer-summary';
import React from 'react';
import ResourceSaveButton from '../post/resource-save-button';
import ResourceShareButton from '../post/resource-share-button';

const ServiceCardReactions = ({ serviceId }: { serviceId: string }) => {
   const { isPending, savesSummary, sharesSummary } =
      useServiceFooterSummaryQuery({
         resourceId: serviceId,
         resourceType: 'service',
      });

   if (isPending) return <p>Loading...</p>;

   return (
      <div className="flex items-center gap-x-2">
         <ResourceSaveButton
            resourceId={serviceId}
            resourceType="service"
            savesSummary={savesSummary!.data}
            iconClassName="size-5.5"
         />
         <ResourceShareButton
            resourceId={serviceId}
            resourceType="service"
            contentToShare={`/service/${serviceId}`}
            sharesSummary={sharesSummary!.data}
            iconClassName="size-5.5"
         />
      </div>
   );
};

export default ServiceCardReactions;
