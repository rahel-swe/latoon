import SettingCard from '@/components/settings/settings-card';
import { Bell, Lock, Monitor, Settings2, User } from 'lucide-react';
import AppearanceSettings from '@/components/settings/appearance-settings';
import NotificationSettings from '@/components/settings/notification-settings';
import PrivacySettings from '@/components/settings/privacy-settings';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@latoon/ui/components/accordion';
import { CardTitle } from '@latoon/ui/components/card';
import Link from 'next/link';

const SettingsPage = () => {
  return (
    <div className="p-4 mx-auto md:px-6 max-w-200 w-full">
      <header className="mb-4">
        <h1 className="text-2xl font-semibold">Settings</h1>
      </header>
      <Accordion type="single" collapsible className="grid gap-4">
        <AccordionItem value="" className="border-0">
          <Link href="/settings/profile">
            <SettingCard
              headerNode={
                // <AccordionTrigger className="border-0 ">
                <CardTitle className="flex items-center gap-2">
                  <User className="text-muted-foreground" />
                  Profile Details
                </CardTitle>
                // </AccordionTrigger>
              }
              description="Manage your personal details, update your name, photo, and other profile information."
            />
          </Link>
        </AccordionItem>

        <AccordionItem value="" className="border-0">
          <Link href="/settings/account">
            <SettingCard
              headerNode={
                // <AccordionTrigger value="" className="border-0">
                <CardTitle className="flex items-center gap-2">
                  <Settings2 className="text-muted-foreground" />
                  Account Settings
                </CardTitle>
                // </AccordionTrigger>
              }
              description="Control your login, security, and account preferences such as password or two-factor authentication."
            />
          </Link>
        </AccordionItem>

        {/* Notifications */}
        <AccordionItem value="notifications" className="border-0">
          <SettingCard
            headerNode={
              <AccordionTrigger className="gap-2">
                <CardTitle className="flex items-center gap-2">
                  <Bell className="text-muted-foreground" />
                  Notifications
                </CardTitle>
              </AccordionTrigger>
            }
            description="Configure push and email alerts to stay informed without distractions."
          >
            <AccordionContent className="pt-2">
              <NotificationSettings />
            </AccordionContent>
          </SettingCard>
        </AccordionItem>

        {/* Appearance */}
        <AccordionItem value="appearance" className="border-0">
          <SettingCard
            headerNode={
              <AccordionTrigger className="gap-2">
                <CardTitle className="flex items-center gap-2">
                  <Monitor className="text-muted-foreground" />
                  Appearance
                </CardTitle>
              </AccordionTrigger>
            }
            description="Personalize your interface with light, dark, or system themes."
          >
            <AccordionContent className="pt-2">
              <AppearanceSettings />
            </AccordionContent>
          </SettingCard>
        </AccordionItem>

        {/* Privacy */}
        <AccordionItem value="privacy" className="border-0">
          <SettingCard
            headerNode={
              <AccordionTrigger className="gap-2">
                <CardTitle className="flex items-center gap-2">
                  <Lock className="text-muted-foreground" />
                  Privacy
                </CardTitle>
              </AccordionTrigger>
            }
            description="Control your data visibility and safeguard personal information."
          >
            <AccordionContent className="pt-2">
              <PrivacySettings />
            </AccordionContent>
          </SettingCard>
        </AccordionItem>
      </Accordion>
    </div>
  );
};

export default SettingsPage;
