import { useCopyLink } from '@/src/hooks/use-copy-link';
import { CURRENT_CLIENT_URL } from '@/src/lib/api-client';
import { DropdownMenuItem } from '@latoon/ui/components/dropdown-menu';
import { toast } from '@latoon/ui/components/sonner';
import { Link } from 'lucide-react';
import { useTranslations } from 'next-intl';

const PostMenuCopyLinkItem = ({ postId }: { postId: string }) => {
   const tCommon = useTranslations('Common');
   const { handleCopyLink } = useCopyLink();

   return (
      <DropdownMenuItem
         onSelect={async () => {
            const copied = await handleCopyLink(
               CURRENT_CLIENT_URL + `/feed/${postId}`
            );
            if (copied) toast.success(tCommon('toast.linkCopied'));
         }}
      >
         <Link />
         {tCommon('copyLink')}
      </DropdownMenuItem>
   );
};

export default PostMenuCopyLinkItem;
