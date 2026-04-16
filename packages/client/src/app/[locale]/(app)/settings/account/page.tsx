import AccountAccess from '@/src/components/settings/account-access';
import AccountDangerZone from '@/src/components/settings/account-danger-zone';
import SecuritySettings from '@/src/components/settings/security-settings';
import PageNavigationHeader from '@/src/components/page-navigation-header';

const AccountPage = () => {
   return (
      <div className="max-w-xl pb-2 mx-auto sm:border-x">
         <PageNavigationHeader title="Account" className="border-b" />
         <div className="w-full flex flex-col gap-6 px-4 sm:px-10 my-8">
            <AccountAccess />
            <SecuritySettings />
            <AccountDangerZone />
         </div>
      </div>
   );
};

export default AccountPage;
