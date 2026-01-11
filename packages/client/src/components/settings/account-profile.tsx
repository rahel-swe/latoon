import UserAvatar from '../user-avatar';
import { cn } from '@/lib/utils';
import { BadgeCheck, BadgeAlert } from 'lucide-react';
import { Button } from '../ui/button';
import { useUploadAvatar } from '@/hooks/use-upload-avatar';
import { useRef } from 'react';
import type { User } from 'better-auth';
import { Badge } from '../ui/badge';

const AccountProfile = ({ user }: { user: User }) => {
  const imageInputRef = useRef<HTMLInputElement | null>(null);
  const { uploading, handleUpload } = useUploadAvatar();
  const isVerified = user.emailVerified;
  return (
    <section className="bg-card">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <UserAvatar className="size-20 sm:size-24 border-4 border-background rounded-full" />
          <Button
            variant="outline"
            size={'sm'}
            className="cursor-pointer text-xs"
            onClick={() => imageInputRef.current?.click()}
          >
            <input
              ref={imageInputRef}
              type="file"
              accept="image/*"
              hidden
              onChange={(e) => handleUpload(e.target.files)}
            />
            {uploading ? 'Uploading...' : 'Change picture'}
          </Button>
        </div>
        <Badge
          variant={isVerified ? 'default' : 'destructive'}
          className={cn(
            'flex items-center gap-1 px-2 py-1 rounded-md text-xs',
            isVerified && 'bg-green-500 text-white'
          )}
        >
          {isVerified ? (
            <BadgeCheck className="h-4 w-4" />
          ) : (
            <BadgeAlert className="h-4 w-4" />
          )}
          {isVerified ? 'Verified' : 'Not verified'}
        </Badge>
      </div>
    </section>
  );
};

export default AccountProfile;
