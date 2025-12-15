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
      url: '#',
      icon: IconDashboard,
    },
    {
      title: 'My Posts',
      url: '#',
      icon: IconListDetails,
    },
    {
      title: 'Saved Items',
      url: '#',
      icon: IconChartBar,
    },
    {
      title: 'Quick Action',
      url: '#',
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
