import { useLocaleNumberFormatter } from '@/src/hooks/locale/use-locale-number-formatter';
import { useAuthRequiredAction } from '@/src/hooks/use-auth-required-action';
import {
   useLikeResourceMutation,
   useUnlikeResourceMutation,
} from '@/src/queries/likes-query';
import { LikesSummary } from '@/src/types/likes-entities';
import { toast } from '@latoon/ui/components/sonner';
import { Toggle } from '@latoon/ui/components/toggle';
import { cn } from '@latoon/ui/lib/utils';
import { Heart } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { useState } from 'react';
import AuthRequiredDrawer from '../auth-required-drawer';

const ResourceLikeButton = ({
   resourceId,
   likesSummary,
   resourceType,
   className,
   iconClassName,
}: {
   resourceId: string;
   resourceType: 'post' | 'comment';
   likesSummary: LikesSummary;
   className?: string;
   iconClassName?: string;
}) => {
   const tToast = useTranslations('Common.toast');
   const { formatNumber } = useLocaleNumberFormatter();
   const [optimisticState, setOptimisticState] = useState<{
      isLiked: boolean;
      likesCount: number;
   } | null>(null);

   const isLiked =
      optimisticState?.isLiked ?? likesSummary?.hasUserLiked ?? false;
   const likesCount = optimisticState?.likesCount ?? likesSummary?.count;

   const { mutate: likePost, isPending: likePostPending } =
      useLikeResourceMutation(resourceType);
   const { mutate: unlikePost, isPending: unlikePostPending } =
      useUnlikeResourceMutation(resourceType);
   const { requireAuth, openAuthDrawer, setOpenAuthDrawer } =
      useAuthRequiredAction();

   const handleLike = () => {
      if (likePostPending || unlikePostPending) return;
      if (!requireAuth()) return;

      const prevLiked = isLiked;
      const prevCount = likesCount;

      const nextLiked = !prevLiked;

      setOptimisticState({
         isLiked: nextLiked,
         likesCount: Math.max(0, (prevCount ?? 0) + (nextLiked ? 1 : -1)),
      });

      const mutation = nextLiked ? likePost : unlikePost;

      mutation(resourceId, {
         onSuccess: () => {
            setOptimisticState(null);
         },
         onError: () => {
            setOptimisticState({
               isLiked: prevLiked,
               likesCount: prevCount ?? 0,
            });

            toast.error(tToast('error'));
         },
      });
   };

   return (
      <div className="flex items-center">
         <Toggle
            pressed={isLiked}
            onPressedChange={handleLike}
            aria-label={isLiked ? 'Unlike resource' : 'Like resource'}
            className={cn(
               'group cursor-pointer data-[state=on]:bg-transparent hover:bg-transparent hover:text-foreground min-w-6 px-0',
               className
            )}
         >
            <Heart
               className={cn(
                  'size-5',
                  'transition-transform ease-in-out group-active:scale-140',
                  isLiked && 'text-destructive',
                  iconClassName
               )}
               fill={isLiked ? 'currentColor' : 'none'}
            />
         </Toggle>
         {likesCount ? (
            <span className="text-xs">{formatNumber(likesCount)}</span>
         ) : null}
         <AuthRequiredDrawer
            open={openAuthDrawer}
            onOpenChange={setOpenAuthDrawer}
         />
      </div>
   );
};

export default ResourceLikeButton;
