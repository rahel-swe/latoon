import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar';
import { cn } from '@/lib/utils';

type UserAvatarProps = {
  user: {
    id: string;
    createdAt: Date;
    updatedAt: Date;
    email: string;
    emailVerified: boolean;
    name: string;
    image?: string | null | undefined;
  };
  className?: string;
};

const UserAvatar = ({ user, className }: UserAvatarProps) => {
  return (
    <Avatar className={cn('size-10', className)}>
      <AvatarImage src={`${user.image}`} alt="User avatar" />
      <AvatarFallback className="font-semibold">
        {user.name.slice(0, 2).toUpperCase()}
      </AvatarFallback>
    </Avatar>
  );
};

export default UserAvatar;
