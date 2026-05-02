import { authClient } from '@/src/lib/auth-client';
import ServiceDeleteButton from './service-delete-button';
import ServiceEditButton from './service-edit-button';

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
      <div className="flex items-center gap-x-2">
         <ServiceDeleteButton
            serviceId={serviceId}
            thumbnailKey={thumbnailKey}
         />
         <ServiceEditButton serviceId={serviceId} />
      </div>
   );
};

export default ServiceCardAuthorActions;
