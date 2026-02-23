'use client';

import { useDeletePostMutation } from '@/src/queries/posts-queries';
import { removeFilesFromSupabase } from '@/src/services/file/remove-file-service';
import { Trash } from 'lucide-react';
import type { AppFile } from '@contracts/shared/types/file-types';
import { DropdownMenuItem } from '@latoon/ui/components/dropdown-menu';
import { useFileDraftStore } from '@/src/store/file-draft-store';
import { toast } from '@latoon/ui/components/sonner';
import { useTranslations } from 'next-intl';

const PostMenuDeleteItem = ({
  postId,
  media,
}: {
  media?: AppFile[];
  postId: string;
}) => {
  const { mutateAsync } = useDeletePostMutation();
  const removeMedia = useFileDraftStore((store) => store.removeFile);
  const totalMediaKeys: string[] = media!.map((file) => file.key);
  const t = useTranslations('Common');

  const deletePost = async () => {
    try {
      await mutateAsync(postId);
      await removeFilesFromSupabase('app_files', totalMediaKeys);
      totalMediaKeys.map((key) => removeMedia(key));
      toast.info('Your post was deleted successfully');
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
