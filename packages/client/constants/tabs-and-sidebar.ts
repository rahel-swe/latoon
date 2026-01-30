import {
  Newspaper,
  FileSignature,
  BookOpen,
  Handshake,
  EllipsisVertical,
  AlignVerticalDistributeEnd,
} from 'lucide-react';

export const SIDEBAR_ITEMS = [
  { value: 'feed', to: '/feed', icon: Newspaper, label: 'Feed' },
  {
    value: 'register',
    to: '/register',
    icon: FileSignature,
    label: 'Register',
  },
  {
    value: 'status',
    to: '/status',
    icon: AlignVerticalDistributeEnd,
    label: 'Status',
  },
  { value: 'learn', to: '/learn', icon: BookOpen, label: 'Learn' },
  { value: 'service', to: '/service', icon: Handshake, label: 'Service' },
  { value: 'more', to: '/more', icon: EllipsisVertical, label: 'More' },
];

export const TABS_ITEMS = [
  { value: 'feed', to: '/feed', icon: Newspaper, label: 'Feed' },
  {
    value: 'register',
    to: '/register',
    icon: FileSignature,
    label: 'Register',
  },
  {
    value: 'status',
    to: '/status',
    icon: AlignVerticalDistributeEnd,
    label: 'Status',
  },
  { value: 'learn', to: '/learn', icon: BookOpen, label: 'Learn' },
  { value: 'service', to: '/service', icon: Handshake, label: 'Service' },
];
