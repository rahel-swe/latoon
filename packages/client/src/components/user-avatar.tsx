'use client';

import {
   Avatar,
   AvatarFallback,
   AvatarImage,
} from '@latoon/ui/components/avatar';
import { authClient } from '@/src/lib/auth-client';
import { cn } from '@latoon/ui/lib/utils';
import { User } from 'lucide-react';
import { Spinner } from '@latoon/ui/components/spinner';
import { useLocaleTextStyle } from '../hooks/locale/use-locale-text-style';

type UserAvatarProps = {
   className?: string;
};

const UserAvatar = ({ className }: UserAvatarProps) => {
   const { data, isPending } = authClient.useSession();
   const { localeStyle } = useLocaleTextStyle();

   if (isPending)
      return (
         <Avatar
            className={cn(
               'size-10 border relative grid place-items-center rounded-sm',
               className
            )}
         >
            <Spinner className="size-6" strokeWidth={1} />
         </Avatar>
      );

   if (!data?.user)
      return (
         <Avatar
            className={cn(
               'size-10 border relative grid place-items-center rounded-sm',
               className
            )}
         >
            <User className="opacity-85" />
         </Avatar>
      );

   const user = data?.user;

   return (
      <>
         <Avatar className={cn('size-10 rounded-sm', className)}>
            {user.image && <AvatarImage src={user.image} alt={'user avatar'} />}
            <AvatarFallback
               dir={localeStyle(user.name).dir}
               className={cn(
                  'font-semibold rounded-sm',
                  localeStyle(user.name).localeClassName
               )}
            >
               {user.name.charAt(0)}
            </AvatarFallback>
         </Avatar>
      </>
   );
};

export default UserAvatar;
