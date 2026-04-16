import { cn } from '@latoon/ui/lib/utils';
import { Gift } from 'lucide-react';
import { Badge } from '@latoon/ui/components/badge';

const PostRewardBadge = ({
   reward,
   isImage,
}: {
   reward?: number;
   isImage: boolean;
}) => {
   if (!reward) return null;

   return (
      <Badge
         className={cn(
            'flex items-center justify-center start-20 -translate-x-1/2 text-black/75 absolute',
            isImage
               ? ' bottom-6 bg-emerald-500/50 text-white/90 backdrop-blur-xl'
               : 'bottom-0 bg-emerald-400 end-1/2'
         )}
      >
         <Gift className="" />
         Reward
      </Badge>
   );
};

export default PostRewardBadge;
