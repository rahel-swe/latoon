import { Badge } from '@/components/ui/badge';
import {
  Field,
  FieldLabel,
  FieldSeparator,
  FieldSet,
} from '@/components/ui/field';
import { Input } from '@/components/ui/input';

import UserAvatar from '@/components/user-avatar';
import { authClient } from '@/lib/auth-client';
import { BadgeAlert, BadgeCheck } from 'lucide-react';

const ProfilePage = () => {
  const { data, isPending, error } = authClient.useSession();
  const isVerified = data?.user.emailVerified;

  if (isPending) return <p>User Data Loading...</p>;

  if (error)
    return (
      <p className="text-red-300">{error.message}, Please reload the page.</p>
    );

  return (
    <div className="w-full gap-4 flex flex-col">
      <div className="flex items-center justify-between mx-4">
        <div className="flex items-center gap-4 mt-4 self-center">
          <UserAvatar user={data!.user} className="size-14" />
          <Badge variant={'outline'} className="cursor-pointer">
            Chage Profile Picture
          </Badge>
        </div>

        <Badge
          variant={isVerified ? 'default' : 'destructive'}
          className={`${isVerified && 'bg-green-300 text-background'}`}
        >
          {isVerified ? <BadgeCheck /> : <BadgeAlert />}
          {isVerified ? 'Verified' : 'Not Verified'}
        </Badge>
      </div>

      <FieldSeparator />

      <FieldSet className="rounded-lg p-4 grid grid-cols-2 md:grid-cols-3">
        <Field className="">
          <FieldLabel>Name</FieldLabel>
          <Input
            type="text"
            placeholder="write edited name"
            defaultValue={data?.user.name}
            className="dark:border-none"
          />
        </Field>
        <Field>
          <FieldLabel>Email</FieldLabel>
          <Input
            className="dark:border-none"
            type="email"
            defaultValue={data!.user.email}
            placeholder="write edited email"
          />
        </Field>
        <Field>
          <FieldLabel>Mobile</FieldLabel>
          <Input
            className="dark:border-none"
            type="text"
            placeholder="write edited email"
            defaultValue={'+9334343878'}
          />
        </Field>
        <Field>
          <FieldLabel>Location</FieldLabel>
          <Input
            className="dark:border-none"
            type="text"
            placeholder="write edited email"
            defaultValue={'Afghanistan'}
          />
        </Field>
      </FieldSet>
    </div>
  );
};

export default ProfilePage;
