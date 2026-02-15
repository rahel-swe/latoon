import { BookOpenText, LifeBuoy, Droplets, LucideIcon } from 'lucide-react';
import { HomeIcon } from './home-icon';
import { StatusIcon } from './status-icon';
import { UserKey } from './user-key';

type Tabs = 'feed' | 'help' | 'status' | 'learn' | 'service' | 'admin';

export const SIDEBAR_ITEMS: {
  value: Tabs;
  to: string;
  icon: LucideIcon;
}[] = [
  { value: 'feed', to: '/feed', icon: HomeIcon },
  {
    value: 'help',
    to: '/help',
    icon: Droplets,
  },
  { value: 'status', to: '/status', icon: StatusIcon },
  { value: 'learn', to: '/learn', icon: BookOpenText },
  { value: 'service', to: '/service', icon: LifeBuoy },
  { value: 'admin', to: '/admin', icon: UserKey },
];

export const TABS_ITEMS: {
  value: Tabs;
  to: string;
  icon: LucideIcon;
}[] = [
  { value: 'feed', to: '/feed', icon: HomeIcon },
  {
    value: 'help',
    to: '/help',
    icon: Droplets,
  },
  { value: 'status', to: '/status', icon: StatusIcon },
  { value: 'learn', to: '/learn', icon: BookOpenText },
  { value: 'service', to: '/service', icon: LifeBuoy },
];
