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
  const { data } = authClient.useSession();
  const isVerified = data?.user.emailVerified;
  return (
    <div className="w-full gap-4 flex flex-col">
      <div className="flex items-center justify-between mx-4">
        <div className="flex items-center gap-4 mt-4 self-center">
          <UserAvatar user={data!.user} className="size-14" />
          <div>
            <h3 className="font-semibold text-lg">{data?.user.name}</h3>
            <h4>{data?.user.email}</h4>
          </div>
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
            value={data?.user.name}
            className="dark:border-none"
          />
        </Field>
        <Field>
          <FieldLabel>Email</FieldLabel>
          <Input
            className="dark:border-none"
            type="email"
            placeholder="write edited email"
            value={data!.user.email}
          />
        </Field>
        <Field>
          <FieldLabel>Mobile</FieldLabel>
          <Input
            className="dark:border-none"
            type="text"
            placeholder="write edited email"
            value={'+9334343878'}
          />
        </Field>
        <Field>
          <FieldLabel>Location</FieldLabel>
          <Input
            className="dark:border-none"
            type="text"
            placeholder="write edited email"
            value={'Afghanistan'}
          />
        </Field>
      </FieldSet>
    </div>
  );
};

export default ProfilePage;
