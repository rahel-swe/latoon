import { useDeletePostMutation } from '@/queries/posts';
import { removeFiles } from '@/services/file/remove-file-service';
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
  const { mutate } = useDeletePostMutation();
  const totalMediaKeys: string[] = media!.map((file) => file.key);

  const deletePost = async () => {
    mutate(postId);
    await removeFiles('app_files', totalMediaKeys);
    toast.info('Your post was deleted successfuly');
  };

  return (
    <DropdownMenuItem onClick={deletePost}>
      <Trash /> Delete
    </DropdownMenuItem>
  );
};

export default PostMenuDeleteItem;
