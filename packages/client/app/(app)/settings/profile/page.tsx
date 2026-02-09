import ProfileDetailsHeader from '@/components/settings/profile-details-header';
import SectionHeader from '@/components/settings/section-header';
import ProfileDetails from '@/components/settings/profile-details-form';

export default function Page() {
  return (
    <div className="w-full max-w-225 sm:border-x min-h-[calc(100dvh-4.5rem)] pb-6 relative">
      <SectionHeader title={'Profile'} />
      <div className="flex flex-col gap-10">
        <ProfileDetailsHeader />
        <ProfileDetails />
      </div>
    </div>
  );
}
