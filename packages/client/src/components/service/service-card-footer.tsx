'use client';

import { Button } from '@latoon/ui/components/button';
import { CardFooter } from '@latoon/ui/components/card';
import { Link } from '@/src/i18n/navigation';
import { ArrowUpRight, Pencil, Trash } from 'lucide-react';
import ResourceSaveButton from '../post/resource-save-button';
import ResourceShareButton from '../post/resource-share-button';
import { useServiceFooterSummaryQuery } from '@/src/hooks/use-service-footer-summary';
import { authClient } from '@/src/lib/auth-client';

interface ServiceCardFooterProps {
   serviceId: string;
   authorId: string;
}

const ServiceCardFooter = ({ serviceId, authorId }: ServiceCardFooterProps) => {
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
                  <Button variant="outline" size="icon-lg" className="size-11">
                     <Trash className="size-5" />
                  </Button>
                  <Link href={`/create/service/${serviceId}`}>
                     <Button
                        variant="outline"
                        size="icon-lg"
                        className="size-11"
                     >
                        <Pencil className="size-5" />
                     </Button>
                  </Link>
               </>
            )}
            <Link href={`/service/${serviceId}`}>
               <Button variant="default" size="icon-lg" className="size-11">
                  <ArrowUpRight className="size-5" />
               </Button>
            </Link>
         </div>
      </CardFooter>
   );
};

export default ServiceCardFooter;
