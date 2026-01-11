import { authClient } from '@/lib/auth-client';
import * as React from 'react';
import { Separator } from '../ui/separator';
import AccountContactInfo from './account-contact-info';
import AccountDangerZone from './account-danger-zone';
import AccountProfile from './account-profile';

const AccountSettings: React.FC = () => {
  const { data, isPending, error } = authClient.useSession();

  if (isPending) return <p className="text-center">Loading profile...</p>;
  if (error) return <p className="text-red-500">{error.message}</p>;

  const user = data!.user;

  return (
    <div className="w-full flex flex-col gap-6 px-6 mb-20 md:px-8 my-4">
      <AccountProfile user={user} />
      <Separator />
      <AccountContactInfo user={user} />
      <Separator />
      <AccountDangerZone />
    </div>
  );
};
export default AccountSettings;
