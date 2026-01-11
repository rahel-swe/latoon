import React from 'react';
import { SettingsProvider } from '../context/settings-provider';

import AppearanceSettings from '../components/settings/appearance-settings';
import NotificationSettings from '../components/settings/notification-settings';
import PrivacySettings from '../components/settings/privacy-settings';
import SecuritySettings from '../components/settings/security-settings';
import SettingCard from '@/components/settings/settings-card';
import { Bell, Lock, Monitor, ShieldCheck, User } from 'lucide-react';
import { Outlet, useLocation } from 'react-router-dom';
import { type SettingsDataType } from 'shared';

type SettingsPageProps = {
  initialData: SettingsDataType;
};

const SettingsPage: React.FC<SettingsPageProps> = ({ initialData }) => {
  const location = useLocation();

  return (
    <SettingsProvider initialData={initialData}>
      {location.pathname === '/settings/user-account' ? (
        <Outlet />
      ) : (
        <div className="p-4 mx-auto md:px-6 mb-16 md:mb-0">
          <header className="mb-4">
            <h1 className="text-2xl font-semibold">Settings</h1>
          </header>
          <div className="grid gap-4">
            <SettingCard
              icon={<User className="text-muted-foreground" />}
              title="Your Account"
              description="See information about your account, edit your info, or learn about deactivation options."
              link="user-account"
            />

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

            <SettingCard
              icon={<ShieldCheck className="text-muted-foreground" />}
              title="Security"
              description="Manage your account’s protection with two‑factor authentication and password controls to keep your data safe."
            >
              <SecuritySettings />
            </SettingCard>
          </div>
        </div>
      )}
    </SettingsProvider>
  );
};

export default SettingsPage;
