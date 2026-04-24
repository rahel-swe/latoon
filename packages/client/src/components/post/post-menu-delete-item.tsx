'use client';

import { DropdownMenuItem } from '@latoon/ui/components/dropdown-menu';
import { Trash } from 'lucide-react';
import { useTranslations } from 'next-intl';

const PostMenuDeleteItem = ({ onClick }: { onClick: () => void }) => {
   const t = useTranslations('Common');

   return (
      <DropdownMenuItem onClick={onClick}>
         <Trash /> {t('delete')}
      </DropdownMenuItem>
   );
};

export default PostMenuDeleteItem;
