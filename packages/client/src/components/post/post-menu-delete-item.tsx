'use client';

import { APP_BUCKET } from '@/src/lib/file/file-utils';
import { useDeletePostMutation } from '@/src/queries/posts-query';
import { removeFilesFromSupabase } from '@/src/services/file/remove-file-service';
import type { AppFile } from '@contracts/shared/types/entities-type';
import { DropdownMenuItem } from '@latoon/ui/components/dropdown-menu';
import { toast } from '@latoon/ui/components/sonner';
import { Trash } from 'lucide-react';
import { useTranslations } from 'next-intl';

const PostMenuDeleteItem = ({
   postId,
   media,
}: {
   media?: AppFile[];
   postId: string;
}) => {
   const { mutateAsync } = useDeletePostMutation();
   const totalMediaKeys: string[] = media!.map((file) => file.key);
   const t = useTranslations('Common');

   const deletePost = async () => {
      try {
         await Promise.all([
            removeFilesFromSupabase(APP_BUCKET, totalMediaKeys),
            mutateAsync(postId),
         ]);

         toast.success('Your post was deleted successfully');
      } catch (error) {
         toast.error(`Failed to delete post`);
         console.log(error);
      }
   };

   return (
      <DropdownMenuItem onClick={deletePost}>
         <Trash /> {t('delete')}
      </DropdownMenuItem>
   );
};

export default PostMenuDeleteItem;
