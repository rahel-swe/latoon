'use client';

import { useUploadAvatar } from '@/hooks/use-upload-avatar';
import { authClient } from '@/lib/auth-client';
import { useRef } from 'react';
import { Badge } from '@latoon/ui/components/badge';
import UserAvatar from '../user-avatar';
import { cn } from '@latoon/ui/lib/utils';

const AccountProfile = ({ className }: { className?: string }) => {
  const { data, isPending, error } = authClient.useSession();
  const { isUploading, handleUpload } = useUploadAvatar();
  const imageInputRef = useRef<HTMLInputElement | null>(null);

  if (isPending) return <p className="text-center">Loading profile...</p>;
  if (error) return <p className="text-red-500">{error.message}</p>;

  const user = data!.user;

  return (
    <section className={cn('bg-card', className)}>
      <div className="flex items-center justify-between">
        <div className="flex items-center flex-col gap-3">
          <div className="flex items-center gap-1 md:gap-2">
            <UserAvatar className="size-16 sm:size-22 border-4 border-background rounded-full" />
            <div>
              <h3 className="font-semibold text-sm md:text-base">
                {user.name}
              </h3>
              <h3 className="font-semibold text-muted-foreground text-xs md:text-sm">
                {user.email}
              </h3>
            </div>
          </div>
          <Badge
            variant="outline"
            className="cursor-pointer text-[0.67rem] py-1 self-start"
            onClick={() => imageInputRef.current?.click()}
          >
            <input
              ref={imageInputRef}
              type="file"
              accept="image/*"
              hidden
              onChange={(e) => handleUpload(e.target.files)}
            />
            {isUploading ? 'Uploading...' : 'Change picture'}
          </Badge>
        </div>
      </div>
    </section>
  );
};

export default AccountProfile;
