'use client';

import { useUpdatePostMutation } from '@/src/queries/posts-queries';
import { Check } from 'lucide-react';
import type { PostStatus } from '@contracts/shared/types/post-types';
import { DropdownMenuItem } from '@latoon/ui/components/dropdown-menu';

const PostMenuMarkItem = ({
  postId,
  currentStatus,
}: {
  postId: string;
  currentStatus: PostStatus;
}) => {
  const { mutate } = useUpdatePostMutation();

  const handleStatus = () => {
    const nextStatus = currentStatus === 'resolved' ? 'active' : 'resolved';

    mutate({
      id: postId,
      status: nextStatus,
    });
  };

  return (
    <DropdownMenuItem onClick={handleStatus} className="capitalize">
      <Check /> Mark {currentStatus === 'resolved' ? 'active' : 'resolved'}
    </DropdownMenuItem>
  );
};

export default PostMenuMarkItem;
