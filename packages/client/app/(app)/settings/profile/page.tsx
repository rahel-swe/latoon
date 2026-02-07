import SettingsSectionHeader from '@/components/settings/settings-section-header';
import ProfileDetails from '@/components/settings/profile-details';
import ProfileHeader from '@/components/settings/profile-header';
import { Button } from '@latoon/ui/components/button';

const ProfilePage = () => {
  return (
    <div className="flex flex-col gap-8 w-full max-w-200 sm:border rounded-sm pb-6">
      <SettingsSectionHeader
        isSubmitting={false}
        rightComponent={<Button type="submit">Save</Button>}
      />
      <ProfileHeader />
      <ProfileDetails />
    </div>
  );
};

export default ProfilePage;
