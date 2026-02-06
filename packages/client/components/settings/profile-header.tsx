'use client';

import { authClient } from '@/lib/auth-client';
import UserAvatar from '../user-avatar';
import { cn } from '@latoon/ui/lib/utils';
import ChangeAvatar from '../change-avatar';

const ProfileHeader = ({ className }: { className?: string }) => {
  return (
    <section className={cn('rounded-lg max-w-150 w-full border', className)}>
      {/* Cover photo area */}
      <div className="relative h-32 sm:h-48 w-full">
        {/* Placeholder for cover image */}
        <div className="h-full w-full bg-muted" />

        {/* Profile avatar positioned over cover */}
        <div className="absolute -bottom-8 left-4 flex items-center gap-3">
          <div className="relative rounded-full overflow-hidden">
            <UserAvatar className="size-16" />
            <ChangeAvatar />
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProfileHeader;
