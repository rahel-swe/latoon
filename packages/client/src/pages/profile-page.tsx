import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
  Field,
  FieldLabel,
  FieldSeparator,
  FieldSet,
} from '@/components/ui/field';
import { Input } from '@/components/ui/input';
import UserAvatar from '@/components/user-avatar';
import { useAvatarUpload } from '@/hooks/use-avatar-upload';
import { authClient } from '@/lib/auth-client';
import { cn } from '@/lib/utils';
import { BadgeAlert, BadgeCheck } from 'lucide-react';
import React from 'react';
import type { User } from 'shared';

const ProfilePage = () => {
  const { data, isPending, error } = authClient.useSession();
  const imageInputRef = React.useRef<HTMLInputElement | null>(null);
  const { uploading, handleUpload } = useAvatarUpload();
  const isVerified = data?.user.emailVerified;

  if (isPending) return <p className="text-center">Loading profile...</p>;
  if (error) return <p className="text-red-500">{error.message}</p>;

  const user: User = data!.user;

  return (
    <div className="w-full flex flex-col gap-y-6 px-6 mb-20">
      {/* Avatar + Verification */}
      <div className="flex justify-between items-center mt-4">
        <div className="flex items-center gap-2">
          <UserAvatar className="size-20 sm:size-24 border-4 border-background" />
          <Badge
            variant="outline"
            className="cursor-pointer"
            onClick={() => imageInputRef.current?.click()}
          >
            <input
              ref={imageInputRef}
              type="file"
              accept="image/*"
              hidden
              onChange={(e) => {
                const file = e.target.files?.[0];
                if (file) handleUpload(file);
              }}
            />
            {uploading ? 'Uploading...' : 'Change Picture'}
          </Badge>
        </div>

        <Badge
          variant={isVerified ? 'default' : 'destructive'}
          className={cn(
            'flex items-center gap-1',
            isVerified && 'bg-green-400 text-white'
          )}
        >
          {isVerified ? <BadgeCheck /> : <BadgeAlert />}
          {isVerified ? 'Verified' : 'Not Verified'}
        </Badge>
      </div>

      <FieldSeparator />

      {/* Editable Info */}
      <FieldSet className="rounded-lg p-4 grid grid-cols-1 sm:grid-cols-2 gap-4">
        <Field>
          <FieldLabel>Name</FieldLabel>
          <Input
            defaultValue={user.name ?? ''}
            placeholder="Enter your full name"
          />
        </Field>
        <Field>
          <FieldLabel>Email</FieldLabel>
          <Input
            defaultValue={user.email ?? ''}
            type="email"
            placeholder="Enter your email address"
          />
        </Field>
        <Field>
          <FieldLabel>Mobile</FieldLabel>
          <Input
            defaultValue={user.phoneNumber ?? ''}
            type="text"
            placeholder="Enter your phone number"
          />
        </Field>
        <Field>
          <FieldLabel>Location</FieldLabel>
          <Input
            defaultValue={'Afghanistan'}
            placeholder="Enter your location"
          />
        </Field>
      </FieldSet>

      {/* Meta Info */}
      <div className="rounded-lg p-4 bg-muted flex flex-col gap-2 text-sm">
        <p>
          <span className="font-semibold">Role:</span> {user.role}
        </p>
        <p>
          <span className="font-semibold">Language:</span>{' '}
          {user.language ?? '—'}
        </p>
        <p>
          <span className="font-semibold">Joined:</span>{' '}
          {new Date(user.createdAt).toLocaleDateString()}
        </p>
        <p>
          <span className="font-semibold">Last Updated:</span>{' '}
          {new Date(user.updatedAt).toLocaleDateString()}
        </p>
      </div>

      {/* Actions */}
      <div className="flex flex-col gap-3 sm:flex-row sm:justify-end">
        <Button
          className={cn(uploading && 'opacity-50 cursor-not-allowed')}
          disabled={uploading}
        >
          Save Changes
        </Button>
      </div>
    </div>
  );
};

export default ProfilePage;
