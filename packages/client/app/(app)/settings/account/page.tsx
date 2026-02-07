import AccountSettings from '@/components/settings/account-settings';
import SettingsSectionHeader from '@/components/settings/settings-section-header';

const AccountPage = () => {
  return (
    <div className="max-w-200 w-full sm:border rounded-xl">
      <SettingsSectionHeader />
      <AccountSettings />
    </div>
  );
};

export default AccountPage;
