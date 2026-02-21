'use client';

import { useQueryClient } from '@tanstack/react-query';
import { Pencil } from 'lucide-react';
import type { PostType } from '@contracts/shared/types/post-types';
import { DropdownMenuItem } from '@latoon/ui/components/dropdown-menu';
import { useRouter } from 'next/navigation';
import { useTranslations } from 'next-intl';

const PostMenuEditItem = ({ postId }: { postId: string }) => {
  const queryClient = useQueryClient();
  const router = useRouter();
  const t = useTranslations('Common');

  return (
    <DropdownMenuItem
      onClick={() => {
        queryClient.invalidateQueries({
          queryKey: ['posts', 'detail', postId],
        });
        router.push(`/create/post/edit/?id=${postId}`);
      }}
    >
      <Pencil />
      {t('edit')}
    </DropdownMenuItem>
  );
};

export default PostMenuEditItem;
