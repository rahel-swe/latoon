'use client';

import type { Like } from '@contracts/shared/types/interaction-type';
import {
   AvatarGroup,
   Avatar,
   AvatarGroupCount,
   AvatarFallback,
   AvatarImage,
} from '@latoon/ui/components/avatar';
import AvatarsGroupSkeleton from '../skeletons/avatars-group-skeleton';
import { useLocaleNumberFormatter } from '@/src/hooks/locale/use-locale-number-formatter';
import { useLocaleTextStyle } from '@/src/hooks/locale/use-locale-text-style';
import { useResourceLikesQuery } from '@/src/queries/likes-query';
import { ResourceParams } from '@/src/hooks/use-post-footer-summary-query';

type LikesAvatarsProps = {
   resourceParams: ResourceParams;
   hasMedia: boolean;
};

const LikesAvatars = ({ resourceParams, hasMedia }: LikesAvatarsProps) => {
   const { data: likesResponse, isPending } =
      useResourceLikesQuery(resourceParams);

   const { formatNumber } = useLocaleNumberFormatter();
   const { localeStyle } = useLocaleTextStyle();

   const data = likesResponse?.data;

   if (isPending)
      return <AvatarsGroupSkeleton className={hasMedia ? 'mt-2' : ''} />;

   const likes = data?.likes as Like[];

   if (!data || data.count < 1)
      return (
         <AvatarGroup className="flex -space-x-2">
            {Array.from({ length: 3 }).map((_, idx) => (
               <Avatar
                  size="sm"
                  key={idx}
                  className="rounded-full bg-primary/20"
               />
            ))}

            <AvatarGroupCount className="text-[0.6rem] pt-0.5">
               {formatNumber(0)}
            </AvatarGroupCount>
         </AvatarGroup>
      );

   return (
      <AvatarGroup>
         {likes.slice(0, 3).map(({ user }) => (
            <Avatar key={user._id} size="sm">
               <AvatarImage src={user.image} />
               <AvatarFallback
                  dir={localeStyle(user.name).dir}
                  className={localeStyle(user.name).localeClassName}
               >
                  {user.name.slice(0, 1)}
               </AvatarFallback>
            </Avatar>
         ))}
         {likes.length > 3 && (
            <AvatarGroupCount className="text-[0.6rem] pt-0.5">
               {formatNumber(likes.length - 3)}
            </AvatarGroupCount>
         )}
      </AvatarGroup>
   );
};

export default LikesAvatars;
