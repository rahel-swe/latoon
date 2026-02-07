'use client';

import { cn } from '@latoon/ui/lib/utils';
import UserAvatar from '../user-avatar';
import ChangeAvatar from '../change-avatar';

interface ProfileHeaderProps {
  className?: string;
}

const ProfileHeader = ({ className }: ProfileHeaderProps) => {
  return (
    <section className={cn('w-full bg-background px-5', className)}>
      {/* Cover photo */}
      <div className="relative h-28 w-full">
        <img
          src="https://copilot.microsoft.com/th/id/BCO.094391ff-c270-46e5-b582-5e2afe4ff58e.png"
          alt="Cover"
          className="h-full w-full object-cover rounded-[0.7rem]"
        />
        <ChangeAvatar />

        {/* Avatar overlay */}
        <div className="absolute -bottom-10 left-6 flex items-center gap-4">
          <div className="relative">
            <UserAvatar className="size-24 rounded-md" />
            <ChangeAvatar />
          </div>
        </div>
      </div>

      {/* Identity section */}
      <div className="pt-14 px-4">
        <h1 className="text-xl font-semibold">Khatibullah Rahel</h1>
      </div>
    </section>
  );
};

export default ProfileHeader;
