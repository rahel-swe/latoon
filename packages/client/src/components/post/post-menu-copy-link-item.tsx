import { useCopyLink } from '@/src/hooks/use-copy-link';
import { CURRENT_CLIENT_URL } from '@/src/lib/api-client';
import { DropdownMenuItem } from '@latoon/ui/components/dropdown-menu';
import { toast } from '@latoon/ui/components/sonner';
import { Link } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { useEffect } from 'react';

const PostMenuCopyLinkItem = ({ postId }: { postId: string }) => {
   const tCommon = useTranslations('Common');
   const tEntity = useTranslations('Entities');

   const { handleCopyLink, isLinkCopied } = useCopyLink();

   useEffect(() => {
      if (isLinkCopied) toast.success(tCommon('toast.linkCopied'));
   }, [isLinkCopied, tCommon, tEntity]);

   return (
      <DropdownMenuItem
         onSelect={() => handleCopyLink(CURRENT_CLIENT_URL + `/feed/${postId}`)}
      >
         <Link />
         {tCommon('copyLink')}
      </DropdownMenuItem>
   );
};

export default PostMenuCopyLinkItem;
