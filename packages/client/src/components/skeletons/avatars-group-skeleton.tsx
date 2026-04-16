import { AvatarGroup, Avatar } from '@latoon/ui/components/avatar';
import { cn } from '@latoon/ui/lib/utils';

const AvatarsGroupSkeleton = ({ className }: { className?: string }) => {
   return (
      <AvatarGroup className={cn('flex -space-x-2', className)}>
         {Array.from({ length: 3 }).map((_, idx) => (
            <Avatar
               size="sm"
               key={idx}
               className=" rounded-full bg-primary/20 animate-pulse"
            />
         ))}
      </AvatarGroup>
   );
};

export default AvatarsGroupSkeleton;
