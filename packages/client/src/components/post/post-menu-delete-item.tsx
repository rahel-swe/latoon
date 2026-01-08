import { useDeletePostMutation } from '@/queries/posts-queries';
import { removeFilesFromSupabase } from '@/services/file/remove-file-service';
import { Trash } from 'lucide-react';
import type { AppFile } from 'shared';
import { DropdownMenuItem } from '../ui/dropdown-menu';
import { toast } from 'sonner';

const PostMenuDeleteItem = ({
  postId,
  media,
}: {
  media?: AppFile[];
  postId: string;
}) => {
  const { mutateAsync } = useDeletePostMutation();
  const totalMediaKeys: string[] = media!.map((file) => file.key);

  const deletePost = async () => {
    try {
      await mutateAsync(postId);
      await removeFilesFromSupabase('app_files', totalMediaKeys);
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
