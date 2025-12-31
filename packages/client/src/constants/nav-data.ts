import {
  BookMarked,
  CircleQuestionMark,
  Grid2X2,
  ListTree,
  RefreshCcwDot,
  Settings,
} from 'lucide-react';

export const sidebarData = {
  navMain: [
    {
      title: 'Dashboard',
      url: 'dashboard',
      icon: Grid2X2,
    },
    { title: 'My Posts', url: 'my-posts', icon: ListTree },
    { title: 'Saved', url: 'saved-items', icon: BookMarked },
    { title: 'Quick Actions', url: 'quick-action', icon: RefreshCcwDot },
  ],

  navSecondary: [
    {
      title: 'Settings',
      url: 'settings',
      icon: Settings,
    },
    {
      title: 'Get Help',
      url: 'get-help',
      icon: CircleQuestionMark,
    },
  ],
};
