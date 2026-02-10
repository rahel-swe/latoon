'use client';

import {
  Edit3,
  ShieldCheck,
  Landmark,
  AlertTriangle,
  LucideIcon,
} from 'lucide-react';

export type MenuItem = {
  href: string;
  icon: LucideIcon;
  title: string;
  description: string;
  label: string;
};

export const CREATE_ITEMS: MenuItem[] = [
  {
    href: '/post-composer?mode=new&type=feed',
    icon: Edit3,
    title: 'Create post',
    description: 'Share updates or announcements.',
    label: 'Recommended',
  },
  {
    href: '/verify?mode=new',
    icon: ShieldCheck,
    title: 'Verify item',
    description: 'Submit docs or report lost / found.',
    label: 'Trusted',
  },
  {
    href: '/directory?mode=new',
    icon: Landmark,
    title: 'Directory entry',
    description: 'Add or update a public listing.',
    label: 'Org / Admin',
  },
  {
    href: '#',
    icon: AlertTriangle,
    title: 'Quick emergency',
    description: 'One-tap urgent help (coming soon).',
    label: 'Soon',
  },
] as const;
