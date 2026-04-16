import type { Comment } from '@contracts/shared/types/comment-type';
import { Button } from '@latoon/ui/components/button';
import { toast } from '@latoon/ui/components/sonner';
import { Pencil, Reply, Trash } from 'lucide-react';
import { useTranslations } from 'next-intl';
import ResourceLikeButton from './resource-like-button';

interface CommentItemActionsProps {
   comment: Comment;
   isOwner: boolean;
   likesSummary: { count: number; hasUserLiked: boolean };
   onDelete: () => void;
   onEdit: () => void;
}

const CommentItemActions = ({
   comment,
   isOwner,
   likesSummary,
   onDelete,
   onEdit,
}: CommentItemActionsProps) => {
   const tCommon = useTranslations('Common');

   return (
      <footer className="mt-2 flex items-center justify-between gap-2">
         <div className="flex items-center gap-2">
            <ResourceLikeButton
               resourceId={comment._id}
               resourceType="comment"
               likesSummary={likesSummary}
               className="hover:bg-transparent"
               iconClassName="size-4.5"
            />

            <Button
               variant="secondary"
               size="xs"
               className="text-xs font-thin text-muted-foreground cursor-pointer w-18 h-6"
               onClick={() => toast.info(tCommon('toast.comingSoon'))}
            >
               <Reply />
               {tCommon('reply')}
            </Button>
         </div>

         {isOwner ? (
            <div className="flex items-center gap-x-4">
               <Button
                  variant="secondary"
                  size="icon-sm"
                  className="text-xs font-thin text-muted-foreground cursor-pointer"
                  onClick={onEdit}
               >
                  <Pencil />
               </Button>
               <Button
                  variant="secondary"
                  size="icon-sm"
                  className="text-xs font-thin text-muted-foreground cursor-pointer"
                  onClick={onDelete}
               >
                  <Trash />
               </Button>
            </div>
         ) : null}
      </footer>
   );
};

export default CommentItemActions;
