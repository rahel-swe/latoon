import { useUpdatePostMutation } from '@/queries/posts-queries';
import { Check } from 'lucide-react';
import type { PostStatus } from 'shared';
import { DropdownMenuItem } from '../ui/dropdown-menu';

const PostMenuMarkItem = ({
  postId,
  nextStatus,
}: {
  nextStatus: PostStatus;
  postId: string;
}) => {
  const { mutate } = useUpdatePostMutation();

  const handleStatus = () => {
    mutate({
      id: postId,
      status: nextStatus,
    });
  };

  return (
    <DropdownMenuItem onClick={handleStatus}>
      <Check /> Mark Resolved
    </DropdownMenuItem>
  );
};

export default PostMenuMarkItem;
