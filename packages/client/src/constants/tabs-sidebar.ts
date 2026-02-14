import { BookOpenText, LifeBuoy, Droplets } from 'lucide-react';
import { HomeIcon } from './home-icon';
import { StatusIcon } from './status-icon';

export const SIDEBAR_ITEMS = [
  { value: 'feed', to: '/feed', icon: HomeIcon, label: 'Feed' },
  {
    value: 'emergency',
    to: '/emergency',
    icon: Droplets,
    label: 'Emergency',
  },
  { value: 'status', to: '/status', icon: StatusIcon, label: 'Status' },
  { value: 'learn', to: '/learn', icon: BookOpenText, label: 'Learn' },
  { value: 'service', to: '/service', icon: LifeBuoy, label: 'Service' },
  { value: 'admin', to: '/admin', icon: LifeBuoy, label: 'Admin' },
];

export const TABS_ITEMS = [
  { value: 'feed', to: '/feed', icon: HomeIcon, label: 'Feed' },
  {
    value: 'emergency',
    to: '/emergency',
    icon: Droplets,
    label: 'Emergency',
  },
  { value: 'status', to: '/status', icon: StatusIcon, label: 'Status' },
  { value: 'learn', to: '/learn', icon: BookOpenText, label: 'Learn' },
  { value: 'service', to: '/service', icon: LifeBuoy, label: 'Service' },
];
