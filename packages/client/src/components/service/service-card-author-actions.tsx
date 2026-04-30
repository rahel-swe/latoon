import React from 'react';
import ServiceDeleteButton from './service-delete-button';
import ServiceEditButton from './service-edit-button';
import { authClient } from '@/src/lib/auth-client';

const ServiceCardAuthorActions = ({
   serviceId,
   authorId,
   thumbnailKey,
}: {
   serviceId: string;
   authorId: string;
   thumbnailKey?: string;
}) => {
   const { isPending, data } = authClient.useSession();

   const isAuthor = authorId === data?.user.id;

   if (!isAuthor || isPending) return null;

   return (
      <>
         <ServiceDeleteButton
            serviceId={serviceId}
            thumbnailKey={thumbnailKey}
         />
         <ServiceEditButton serviceId={serviceId} />
      </>
   );
};

export default ServiceCardAuthorActions;
