'use client';

import { useQueryClient } from '@tanstack/react-query';
import { Pencil } from 'lucide-react';
import { DropdownMenuItem } from '@latoon/ui/components/dropdown-menu';
import { useTranslations } from 'next-intl';
import { useRouter as useNextIntlRouter } from '@/src/i18n/navigation';
import { useRouter } from '@bprogress/next/app';

const PostMenuEditItem = ({ postId }: { postId: string }) => {
  const t = useTranslations('Common');

  const queryClient = useQueryClient();
  const router = useRouter({
    customRouter: useNextIntlRouter,
  });

  return (
    <DropdownMenuItem
      onClick={() => {
        queryClient.invalidateQueries({
          queryKey: ['posts', 'detail', postId],
        });
        router.push(`/create/post/${postId}`);
      }}
    >
      <Pencil />
      {t('edit')}
    </DropdownMenuItem>
  );
};

export default PostMenuEditItem;
