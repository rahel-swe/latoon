import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar';
import { authClient } from '@/lib/auth-client';
import { cn } from '@/lib/utils';
import { Navigate } from 'react-router-dom';
import { Spinner } from './ui/spinner';

type UserAvatarProps = {
  className?: string;
};

const UserAvatar = ({ className }: UserAvatarProps) => {
  const { data, isPending, error } = authClient.useSession();

  if (isPending)
    return (
      <Avatar
        className={cn(
          'size-10 border relavtive grid place-items-center',
          className
        )}
      >
        <Spinner className="size-9" strokeWidth={1} />
      </Avatar>
    );
  if (error) console.log(error);

  if (!data?.user) return <Navigate to={'/auth'} />;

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
