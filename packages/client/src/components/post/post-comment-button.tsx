import { useLocaleNumberFormatter } from '@/src/hooks/locale/use-locale-number-formatter';
import { useBProgressRouter } from '@/src/hooks/use-bprogress-router';
import { CommentSummary } from '@/src/types/comment-entities';
import { Button } from '@latoon/ui/components/button';
import { MessageCircle } from 'lucide-react';

const PostCommentButton = ({
   postId,
   commentSummary,
}: {
   postId: string;
   commentSummary?: CommentSummary;
}) => {
   const router = useBProgressRouter();
   const { formatNumber } = useLocaleNumberFormatter();

   const { count, hasUserCommented } = commentSummary ?? {
      count: 0,
      hasUserCommented: false,
   };

   return (
      <div className="flex items-center">
         <Button
            variant="ghost"
            size={'icon'}
            aria-label="Comment on post"
            onClick={() => router.push(`/feed/${postId}`)}
            className="cursor-pointer min-w-6 w-min dark:hover:bg-transparent"
         >
            <MessageCircle
               className="size-4.5"
               fill={hasUserCommented ? 'currentColor' : 'none'}
            />
         </Button>
         {count ? <span className="text-xs">{formatNumber(count)}</span> : null}
      </div>
   );
};

export default PostCommentButton;
