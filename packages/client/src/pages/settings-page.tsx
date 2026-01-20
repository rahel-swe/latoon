import { SettingsProvider } from '../context/settings-provider';

import SettingCard from '@/components/settings/settings-card';
import { Bell, Lock, Monitor } from 'lucide-react';
import AppearanceSettings from '../components/settings/appearance-settings';
import NotificationSettings from '../components/settings/notification-settings';
import PrivacySettings from '../components/settings/privacy-settings';

const SettingsPage = () => {
  return (
    <SettingsProvider>
      <div className="p-4 mx-auto md:px-6 mb-16 md:mb-0">
        <header className="mb-4">
          <h1 className="text-2xl font-semibold">Settings</h1>
        </header>
        <div className="grid gap-4">
          <SettingCard
            icon={<Bell className="text-muted-foreground" />}
            title="Notifications"
            description="Configure push and email alerts to stay informed without distractions."
          >
            <NotificationSettings />
          </SettingCard>

          <SettingCard
            icon={<Monitor className="text-muted-foreground" />}
            title="Appearance"
            description="Personalize your interface with light, dark, or system themes."
          >
            <AppearanceSettings />
          </SettingCard>

          <SettingCard
            icon={<Lock className="text-muted-foreground" />}
            title="Privacy"
            description="Control your data visibility and safeguard personal information."
          >
            <PrivacySettings />
          </SettingCard>
        </div>
      </div>
    </SettingsProvider>
  );
};

export default SettingsPage;
