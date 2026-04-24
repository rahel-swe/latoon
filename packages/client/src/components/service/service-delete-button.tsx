import { APP_BUCKET } from '@/src/lib/file/file-utils';
import { useDeleteServiceMutation } from '@/src/queries/services-query';
import { removeFilesFromSupabase } from '@/src/services/file/remove-file-service';
import { Button } from '@latoon/ui/components/button';
import { toast } from '@latoon/ui/components/sonner';
import { Spinner } from '@latoon/ui/components/spinner';
import { Trash } from 'lucide-react';
import DeleteResourceDialog from '../delete-resource-dialog';
import { useState } from 'react';

const ServiceDeleteButton = ({
   serviceId,
   thumbnailKey,
}: {
   serviceId: string;
   thumbnailKey?: string;
}) => {
   const [open, setOpen] = useState(false);
   const { isPending, mutateAsync } = useDeleteServiceMutation();

   const filesKeysToRemove = thumbnailKey ? [thumbnailKey] : null;

   const deleteService = async () => {
      try {
         await Promise.all([
            filesKeysToRemove &&
               removeFilesFromSupabase(APP_BUCKET, filesKeysToRemove),
            mutateAsync(serviceId),
         ]);

         toast.success('Your service was deleted successfully');
      } catch (error) {
         toast.error(`Failed to delete service`);
         console.log(error);
      }
   };

   return (
      <>
         <Button
            onClick={() => setOpen(true)}
            variant="outline"
            size="icon-lg"
            className="size-10"
         >
            <Trash className="size-5" />
            {isPending && (
               <Spinner
                  className="absolute size-12 text-muted-foreground"
                  strokeWidth={1.5}
               />
            )}
         </Button>
         <DeleteResourceDialog
            entity={'service'}
            onConfirm={deleteService}
            onOpenChange={setOpen}
            open={open}
         />
      </>
   );
};

export default ServiceDeleteButton;
