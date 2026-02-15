'use client'

import {
  Avatar,
  AvatarFallback,
  AvatarImage,
} from '@latoon/ui/components/avatar';
import { authClient } from '@/src/lib/auth-client';
import { cn } from '@latoon/ui/lib/utils';
import { User } from 'lucide-react';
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
          'size-10 border relative grid place-items-center rounded-sm',
          className,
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
          className,
        )}
      >
        <User className="opacity-85" />
      </Avatar>
    );

  const initials = data.user.name?.slice(0, 2).toUpperCase() ?? '??';

  const image = data?.user?.image;

  return (
    <Avatar className={cn('size-10 rounded-sm', className)}>
      {image && <AvatarImage src={image} alt={'user avatar'} />}
      <AvatarFallback className="font-semibold rounded-sm">
        {initials}
      </AvatarFallback>
    </Avatar>
  );
};

export default UserAvatar;
