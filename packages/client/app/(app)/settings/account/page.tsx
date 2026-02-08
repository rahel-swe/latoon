import AccountAccess from '@/components/settings/account-access';
import AccountDangerZone from '@/components/settings/account-danger-zone';
import SectionHeader from '@/components/settings/section-header';
import SecuritySettings from '@/components/settings/security-settings';

const AccountPage = () => {
  return (
    <div className="max-w-200 w-full sm:border rounded-xl">
      <SectionHeader />
      <div className="w-full flex flex-col gap-6 px-4 sm:px-10 my-8">
        <AccountAccess />
        <SecuritySettings />
        <AccountDangerZone />
      </div>
    </div>
  );
};

export default AccountPage;
