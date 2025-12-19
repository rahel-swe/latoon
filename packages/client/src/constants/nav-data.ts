import {
  IconChartBar,
  IconDashboard,
  IconHelp,
  IconListDetails,
  IconMailFast,
  IconSettings,
} from '@tabler/icons-react';

export const sidebarData = {
  navMain: [
    {
      title: 'Dashboard',
      url: 'home',
      icon: IconDashboard,
    },
    {
      title: 'My Posts',
      url: 'profile',
      icon: IconListDetails,
    },
    {
      title: 'Saved Items',
      url: 'directory',
      icon: IconChartBar,
    },
    {
      title: 'Quick Action',
      url: 'notice-board',
      icon: IconMailFast,
    },
  ],

  navSecondary: [
    {
      title: 'Settings',
      url: '#',
      icon: IconSettings,
    },
    {
      title: 'Get Help',
      url: '#',
      icon: IconHelp,
    },
  ],
};
