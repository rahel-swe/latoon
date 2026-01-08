import { useUpdatePostMutation } from '@/queries/posts-queries';
import { Check } from 'lucide-react';
import type { PostStatus } from 'shared';
import { DropdownMenuItem } from '../ui/dropdown-menu';

const PostMenuMarkItem = ({
  postId,
  currentStatus,
  defaultStatus,
  nextStatus,
}: {
  postId: string;
  defaultStatus: PostStatus;
  currentStatus: PostStatus;
  nextStatus: PostStatus;
}) => {
  const { mutate } = useUpdatePostMutation();

  const handleStatus = () => {
    const targetStatus =
      currentStatus === 'resolved' ? defaultStatus : nextStatus;

    mutate({
      id: postId,
      status: targetStatus,
    });
  };

  return (
    <DropdownMenuItem onClick={handleStatus}>
      <Check /> Mark {currentStatus === 'resolved' ? defaultStatus : 'Resolved'}
    </DropdownMenuItem>
  );
};

export default PostMenuMarkItem;
