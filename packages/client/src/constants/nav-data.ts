import {
  BookmarkCheck,
  CircleGauge,
  CircleQuestionMark,
  RefreshCcwDot,
  Settings,
} from 'lucide-react';

export const sidebarData = {
  navMain: [
    {
      title: 'Dashboard',
      url: 'dashboard',
      icon: CircleGauge,
    },
    { title: 'Quick Actions', url: 'quick-action', icon: RefreshCcwDot },
    { title: 'Saved', url: 'saved-items', icon: BookmarkCheck },
    {
      title: 'Settings',
      url: 'settings',
      icon: Settings,
    },
    {
      title: ' Help & Support',
      url: 'get-help',
      icon: CircleQuestionMark,
    },
  ],
};
