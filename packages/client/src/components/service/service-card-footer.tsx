'use client';

import { useServiceFooterSummaryQuery } from '@/src/hooks/use-service-footer-summary';
import { Link } from '@/src/i18n/navigation';
import { authClient } from '@/src/lib/auth-client';
import { Button } from '@latoon/ui/components/button';
import { CardFooter } from '@latoon/ui/components/card';
import { ArrowUpRight, Pencil } from 'lucide-react';
import ResourceSaveButton from '../post/resource-save-button';
import ResourceShareButton from '../post/resource-share-button';
import ServiceDeleteButton from './service-delete-button';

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
   const { isPending: userDataPending, data } = authClient.useSession();

   if (isPending || userDataPending) return <p>Loading...</p>;

   const isAuthor = authorId === data?.user.id;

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
            {isAuthor && (
               <>
                  <ServiceDeleteButton
                     serviceId={serviceId}
                     thumbnailKey={thumbnailKey}
                  />
                  <Link href={`/create/service/${serviceId}`}>
                     <Button
                        variant="outline"
                        size="icon-lg"
                        className="size-10"
                     >
                        <Pencil className="size-5" />
                     </Button>
                  </Link>
               </>
            )}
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
