import { toast } from '@latoon/ui/components/sonner';
import { useTranslations } from 'next-intl';
import { useState } from 'react';
import { APP_BUCKET } from '../lib/file/file-utils';
import { useDeletePostMutation } from '../queries/posts-query';
import { removeFilesFromSupabase } from '../services/file/remove-file-service';
import { AppFile } from '@contracts/shared/types/entities-type';

export const usePostDelete = (postId: string, media?: AppFile[]) => {
   const [openDialog, setOpenDialog] = useState(false);
   const { mutateAsync } = useDeletePostMutation();
   const totalMediaKeys: string[] = media!.map((file) => file.key);
   const t = useTranslations('Common');
   const tEntities = useTranslations('Entities');

   const deletePost = async () => {
      try {
         await Promise.all([
            removeFilesFromSupabase(APP_BUCKET, totalMediaKeys),
            mutateAsync(postId),
         ]);

         toast.success(
            t('toast.entityDeleted', {
               entity: tEntities('post'),
            })
         );
      } catch (error) {
         toast.error(t('toast.error'));
      }
   };

   return {
      openDialog,
      setOpenDialog,
      deletePost,
   };
};
