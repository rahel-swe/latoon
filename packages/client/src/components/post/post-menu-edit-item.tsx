'use client';

import { useBProgressRouter } from '@/src/hooks/use-bprogress-router';
import { DropdownMenuItem } from '@latoon/ui/components/dropdown-menu';
import { useQueryClient } from '@tanstack/react-query';
import { Pencil } from 'lucide-react';
import { useTranslations } from 'next-intl';

const PostMenuEditItem = ({ postId }: { postId: string }) => {
   const t = useTranslations('Common');

   const queryClient = useQueryClient();
   const router = useBProgressRouter();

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
