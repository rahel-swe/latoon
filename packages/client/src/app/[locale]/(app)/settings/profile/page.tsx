import ProfileDetailsHeader from '@/src/components/settings/profile-details-header';
import ProfileDetails from '@/src/components/settings/profile-details-form';
import PageNavigationHeader from '@/src/components/page-navigation-header';

export default function ProfilePage() {
   return (
      <div className="max-w-xl mx-auto sm:border-x">
         <PageNavigationHeader title="Profile" className="border-b" />
         <div className="flex flex-col gap-10 mt-8">
            <ProfileDetailsHeader />
            <ProfileDetails />
         </div>
      </div>
   );
}
