import {
  Bookmark,
  ChartNoAxesCombined,
  CircleQuestionMark,
  FastForward,
  FolderOpen,
  Settings,
} from 'lucide-react';

export const sidebarData = {
  navMain: [
    {
      title: 'Overview',
      url: 'dashboard',
      icon: ChartNoAxesCombined,
    },
    { title: 'Posts', url: 'my-posts', icon: FolderOpen },
    { title: 'Saved', url: 'saved-items', icon: Bookmark },
    { title: 'Actions', url: 'quick-action', icon: FastForward },
  ],

  navSecondary: [
    {
      title: 'Settings',
      url: '#',
      icon: Settings,
    },
    {
      title: 'Get Help',
      url: '#',
      icon: CircleQuestionMark,
    },
  ],
};
