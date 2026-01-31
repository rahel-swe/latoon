import {
  FilePenLine,
  BookOpenText,
  LifeBuoy,
  EllipsisVertical,
} from 'lucide-react';
import { HomeIcon } from './home-icon';
import { StatusIcon } from './status-icon';

export const SIDEBAR_ITEMS = [
  { value: 'feed', to: '/feed', icon: HomeIcon, label: 'Feed' },
  {
    value: 'register',
    to: '/register',
    icon: FilePenLine,
    label: 'Register',
  },
  { value: 'status', to: '/status', icon: StatusIcon, label: 'Status' },
  { value: 'learn', to: '/learn', icon: BookOpenText, label: 'Learn' },
  { value: 'service', to: '/service', icon: LifeBuoy, label: 'Service' },
  { value: 'more', to: '/more', icon: EllipsisVertical, label: 'More' },
];

export const TABS_ITEMS = [
  { value: 'feed', to: '/feed', icon: HomeIcon, label: 'Feed' },
  {
    value: 'register',
    to: '/register',
    icon: FilePenLine,
    label: 'Register',
  },
  { value: 'status', to: '/status', icon: StatusIcon, label: 'Status' },
  { value: 'learn', to: '/learn', icon: BookOpenText, label: 'Learn' },
  { value: 'service', to: '/service', icon: LifeBuoy, label: 'Service' },
];
