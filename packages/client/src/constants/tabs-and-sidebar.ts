import {
  BookmarkCheck,
  CircleGauge,
  GraduationCap,
  Home,
  LibraryBig,
  Megaphone,
  RefreshCcwDot,
  Settings,
} from 'lucide-react';

export const SIDEBAR_ITEMS = {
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
    // {
    //   title: ' Help & Support',
    //   url: 'get-help',
    //   icon: CircleQuestionMark,
    // },
  ],
};

export const TABS_ITEMS = [
  { value: 'feed', to: '/feed', icon: Home, label: 'Feed' },
  {
    value: 'directory',
    to: '/directory',
    icon: LibraryBig,
    label: 'Directory',
  },
  {
    value: 'notice-board',
    to: '/notice-board',
    icon: Megaphone,
    label: 'Notice',
  },
  {
    value: 'educational-hub',
    to: '/educational-hub',
    icon: GraduationCap,
    label: 'Learn',
  },
];
