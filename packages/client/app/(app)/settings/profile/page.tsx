'use client';

import SaveBar from '@/components/settings/account-save-bar';
import ProfileDetails from '@/components/settings/profile-details';
import ProfileHeader from '@/components/settings/profile-header';
import { Separator } from '@latoon/ui/components/separator';

const LearnPage = () => {
  return (
    <div className="flex flex-col gap-8 w-full max-w-160 sm:border rounded-sm">
      <SaveBar handleCancel={() => {}} isDirty={false} isSubmitting={false} />
      <Separator className="-mt-4" />
      <ProfileHeader />
      <ProfileDetails />
    </div>
  );
};

export default LearnPage;
