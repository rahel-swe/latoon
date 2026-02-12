'use client';

import { useQueryClient } from '@tanstack/react-query';
import { Pencil } from 'lucide-react';
import type { PostType } from '@contracts/shared/types/post-types';
import { DropdownMenuItem } from '@latoon/ui/components/dropdown-menu';
import { useRouter } from 'next/navigation';

const PostMenuEditItem = ({
  postType,
  postId,
}: {
  postType: PostType;
  postId: string;
}) => {
  const queryClient = useQueryClient();
  const router = useRouter();

  return (
    <DropdownMenuItem
      onClick={() => {
        queryClient.invalidateQueries({
          queryKey: ['posts', 'detail', postId],
        });
        router.push(`/post-composer?mode=edit&type=${postType}&id=${postId}`);
      }}
    >
      <Pencil />
      Edit
    </DropdownMenuItem>
  );
};

export default PostMenuEditItem;
