'use client';

import { useServiceFooterSummaryQuery } from '@/src/hooks/use-service-footer-summary';
import { Link } from '@/src/i18n/navigation';
import { Button } from '@latoon/ui/components/button';
import { CardFooter } from '@latoon/ui/components/card';
import { ArrowUpRight } from 'lucide-react';
import ResourceSaveButton from '../post/resource-save-button';
import ResourceShareButton from '../post/resource-share-button';
import ServiceCardAuthorActions from './service-card-author-actions';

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
   const { isPending, savesSummary, sharesSummary } =
      useServiceFooterSummaryQuery({
         resourceId: serviceId,
         resourceType: 'service',
      });

   if (isPending) return <p>Loading...</p>;

   return (
      <CardFooter className="my-3 justify-between px-0">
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

         <div className="flex items-center gap-x-2">
            <ServiceCardAuthorActions
               serviceId={serviceId}
               authorId={authorId}
               thumbnailKey={thumbnailKey}
            />
            <Link href={`/service/${serviceId}`}>
               <Button variant="default" size="icon-lg" className="size-12">
                  <ArrowUpRight className="size-5" />
               </Button>
            </Link>
         </div>
      </CardFooter>
   );
};

export default ServiceCardFooter;
