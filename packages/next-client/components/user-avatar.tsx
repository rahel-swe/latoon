'use client';

import {
  Avatar,
  AvatarFallback,
  AvatarImage,
} from '@latoon/ui/components/avatar';
import { authClient } from '@/lib/auth-client';
import { cn } from '@latoon/ui/lib/utils';
import { UserRound } from 'lucide-react';
import { Spinner } from '@latoon/ui/components/spinner';

type UserAvatarProps = {
  className?: string;
};

const UserAvatar = ({ className }: UserAvatarProps) => {
  const { data, isPending } = authClient.useSession();

  if (isPending)
    return (
      <Avatar
        className={cn(
          'size-10 border relavtive grid place-items-center',
          className,
        )}
      >
        <Spinner className="size-9" strokeWidth={1} />
      </Avatar>
    );

  if (!data?.user)
    return (
      <Avatar
        className={cn(
          'size-10 border relavtive grid place-items-center',
          className,
        )}
      >
        <UserRound className="opacity-85" />
      </Avatar>
    );

  return (
    <Avatar className={cn('size-10', className)}>
      <AvatarImage src={`${data.user.image}`} alt="User avatar" />
      <AvatarFallback className="font-semibold">
        {data.user.name.slice(0, 2).toUpperCase()}
      </AvatarFallback>
    </Avatar>
  );
};

export default UserAvatar;
