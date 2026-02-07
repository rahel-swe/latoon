'use client';

import SettingsSectionHeader from '@/components/settings/settings-section-header';
import ProfileDetails from '@/components/settings/profile-details';
import ProfileHeader from '@/components/settings/profile-header';
import { Button } from '@latoon/ui/components/button';
import { useState } from 'react';

const ProfilePage = () => {
  const [isDirty, setIsDiry] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  return (
    <div className="w-full max-w-200 sm:border rounded-xl pb-6">
      <SettingsSectionHeader
        isSubmitting={isSubmitting}
        rightComponent={
          isDirty && (
            <Button
              type="submit"
              form="profile-form"
              className="cursor-pointer"
              disabled={isSubmitting}
            >
              Save
            </Button>
          )
        }
      />
      <div className="flex flex-col gap-10 mt-8">
        <ProfileHeader />
        <ProfileDetails
          handleDetailsChange={(isDirty, isSubmitting) => {
            setIsDiry(isDirty);
            setIsSubmitting(isSubmitting);
          }}
        />
      </div>
    </div>
  );
};

export default ProfilePage;
