'use client';

import { cn } from '@latoon/ui/lib/utils';
import UserAvatar from '../user-avatar';
import ChangeAvatar from '../change-avatar';
import { authClient } from '@/lib/auth-client';

interface ProfileHeaderProps {
  className?: string;
}

const ProfileHeader = ({ className }: ProfileHeaderProps) => {
  const { data, isPending } = authClient.useSession();

  if (isPending) return <div>Pending...</div>;

  return (
    <section className={cn('w-full bg-background px-5 mb-12', className)}>
      {/* Cover photo */}
      <div className="relative h-28 w-full">
        <img
          src={data?.user.image ?? ''}
          alt="Cover"
          className="h-full w-full object-cover rounded-xl"
        />
        <ChangeAvatar className="translate-x-25" />

        {/* Avatar overlay */}
        <div className="absolute -bottom-14 left-10 flex items-center gap-4">
          <div className="relative">
            <UserAvatar className="size-28 rounded-xl" />
            <ChangeAvatar />
          </div>
        </div>
      </div>

      {/* Identity section */}
    </section>
  );
};

export default ProfileHeader;
