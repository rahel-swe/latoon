import { useDeletePostMutation } from '@/queries/posts';
import { Trash } from 'lucide-react';
import { DropdownMenuItem } from '../ui/dropdown-menu';

const PostMenuDeleteItem = ({ postId }: { postId: string }) => {
  const { mutate } = useDeletePostMutation();
  return (
    <DropdownMenuItem
      onClick={() =>
        mutate(postId, {
          onError: (error) => console.log(error),
        })
      }
    >
      <Trash /> Delete
    </DropdownMenuItem>
  );
};

export default PostMenuDeleteItem;
