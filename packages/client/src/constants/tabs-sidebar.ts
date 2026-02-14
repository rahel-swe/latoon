import { BookOpenText, LifeBuoy, Droplets } from 'lucide-react';
import { HomeIcon } from './home-icon';
import { StatusIcon } from './status-icon';

export const SIDEBAR_ITEMS = [
  { value: 'feed', to: '/feed', icon: HomeIcon },
  {
    value: 'help',
    to: '/help',
    icon: Droplets,
  },
  { value: 'status', to: '/status', icon: StatusIcon },
  { value: 'learn', to: '/learn', icon: BookOpenText },
  { value: 'service', to: '/service', icon: LifeBuoy },
  { value: 'admin', to: '/admin', icon: LifeBuoy },
];

export const TABS_ITEMS = [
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
