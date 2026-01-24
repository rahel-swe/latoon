import SettingCard from '@/components/settings/settings-card';
import { Bell, ChevronRight, Lock, Monitor, User } from 'lucide-react';
import AppearanceSettings from '../components/settings/appearance-settings';
import NotificationSettings from '../components/settings/notification-settings';
import PrivacySettings from '../components/settings/privacy-settings';
import { Link } from 'react-router-dom';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { CardTitle } from '@/components/ui/card';

const SettingsPage = () => {
  return (
    <div className="p-4 mx-auto md:px-6 mb-16 md:mb-0">
      <header className="mb-4">
        <h1 className="text-2xl font-semibold">Settings</h1>
      </header>
      <Accordion type="single" collapsible className="grid gap-4">
        <Link to="/user-account">
          <SettingCard
            headerNode={
              <>
                <User className="text-muted-foreground" />
                <CardTitle>
                  Your Account
                  <ChevronRight className="absolute right-2 top-1/2 -translate-y-1/2 text-foreground/90" />
                </CardTitle>
              </>
            }
            description="See information about your account, edit your info, or learn about deactivation options."
          />
        </Link>

        {/* Notifications */}
        <AccordionItem value="notifications" className="border-0">
          <SettingCard
            headerNode={
              <AccordionTrigger className="flex items-center">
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
              <AccordionTrigger>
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
              <AccordionTrigger>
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
