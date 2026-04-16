import PageNavigationHeader from '@/src/components/page-navigation-header';
import AppearanceSettings from '@/src/components/settings/appearance-settings';
import NotificationSettings from '@/src/components/settings/notification-settings';
import PrivacySettings from '@/src/components/settings/privacy-settings';
import SettingAccordionItem, {
   SettingConfig,
} from '@/src/components/settings/setting-accordion-item';
import { Accordion } from '@latoon/ui/components/accordion';
import { Bell, Lock, Monitor, Settings2, User } from 'lucide-react';

const settingsConfig: SettingConfig[] = [
   {
      value: 'profile',
      icon: <User className="text-muted-foreground" />,
      title: 'Profile Details',
      description:
         'Manage your personal details, update your name, photo, and other profile information.',
      href: '/settings/profile',
   },
   {
      value: 'account',
      icon: <Settings2 className="text-muted-foreground" />,
      title: 'Account Settings',
      description:
         'Control your login, security, and account preferences such as password or two-factor authentication.',
      href: '/settings/account',
   },
   {
      value: 'notifications',
      icon: <Bell className="text-muted-foreground" />,
      title: 'Notifications',
      description:
         'Configure push and email alerts to stay informed without distractions.',
      content: <NotificationSettings />,
   },
   {
      value: 'appearance',
      icon: <Monitor className="text-muted-foreground" />,
      title: 'Appearance',
      description:
         'Personalize your interface with light, dark, or system themes.',
      content: <AppearanceSettings />,
   },
   {
      value: 'privacy',
      icon: <Lock className="text-muted-foreground" />,
      title: 'Privacy',
      description:
         'Control your data visibility and safeguard personal information.',
      content: <PrivacySettings />,
   },
];

const SettingsPage = () => {
   return (
      <div className="pb-4 mx-auto md:px-6 max-w-225 w-full">
         <PageNavigationHeader
            title="Settings"
            backButtonClassName="sm:hidden"
         />

         <Accordion
            type="single"
            collapsible
            className="grid gap-4 px-4 border-0"
         >
            {settingsConfig.map((item) => (
               <SettingAccordionItem key={item.value} {...item} />
            ))}
         </Accordion>
      </div>
   );
};

export default SettingsPage;
