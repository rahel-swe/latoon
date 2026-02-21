'use client';

import { useQueryClient } from '@tanstack/react-query';
import { Pencil } from 'lucide-react';
import type { PostType } from '@contracts/shared/types/post-types';
import { DropdownMenuItem } from '@latoon/ui/components/dropdown-menu';
import { useRouter } from 'next/navigation';
import { toast } from '@latoon/ui/components/sonner';
import { useTranslations } from 'next-intl';

const PostMenuEditItem = ({
  postType,
  postId,
}: {
  postType: PostType;
  postId: string;
}) => {
  const queryClient = useQueryClient();
  const router = useRouter();
  const t = useTranslations('Common');

  return (
    <DropdownMenuItem
      onClick={() => {
        queryClient.invalidateQueries({
          queryKey: ['posts', 'detail', postId],
        });
        router.push(`/create/post?mode=edit&type=${postType}&id=${postId}`);
      }}
    >
      <Pencil />
      {t('edit')}
    </DropdownMenuItem>
  );
};

export default PostMenuEditItem;
