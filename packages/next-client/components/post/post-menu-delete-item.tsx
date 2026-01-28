'use client';

import { useDeletePostMutation } from '@/queries/posts-queries';
import { removeFilesFromSupabase } from '@/services/file/remove-file-service';
import { Trash } from 'lucide-react';
import type { AppFile } from '@contracts/shared/types/post-types';
import { DropdownMenuItem } from '@latoon/ui/components/dropdown-menu';
import { toast } from 'sonner';
import { usePostDraftStore } from '@/store/post-draft-store';

const PostMenuDeleteItem = ({
  postId,
  media,
}: {
  media?: AppFile[];
  postId: string;
}) => {
  const { mutateAsync } = useDeletePostMutation();
  const removeMedia = usePostDraftStore((store) => store.removeMedia);
  const totalMediaKeys: string[] = media!.map((file) => file.key);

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
      <Trash /> Delete
    </DropdownMenuItem>
  );
};

export default PostMenuDeleteItem;
