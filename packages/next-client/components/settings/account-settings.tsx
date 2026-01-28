import { ShieldCheck } from 'lucide-react';
import { Separator } from '../ui/separator';
import AccountContactInfo from './account-contact-info';
import AccountDangerZone from './account-danger-zone';
import AccountProfile from './account-profile';
import SecuritySettings from './security-settings';
import SettingCard from './settings-card';

const AccountSettings = () => {
  return (
    <div className="w-full flex flex-col gap-6 px-6 mb-20 sm:my-8 md:px-12 my-4">
      <AccountProfile />
      <Separator />
      <AccountContactInfo />
      <Separator />
      <SettingCard
        icon={<ShieldCheck className="text-muted-foreground" />}
        title="Security"
        description="Manage your account’s protection with two‑factor authentication and password controls to keep your data safe."
      >
        <SecuritySettings />
      </SettingCard>
      <AccountDangerZone />
    </div>
  );
};

export default AccountSettings;
