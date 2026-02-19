import {
  ShieldCheck,
  Landmark,
  AlertTriangle,
  LucideIcon,
  Pencil,
} from 'lucide-react';

export type CreateType = 'post' | 'verify' | 'directory' | 'help';

export type MenuItem = {
  href: `/create/${CreateType}`;
  icon: LucideIcon;
  title: string;
  description: string;
};

export const CREATE_ITEMS: MenuItem[] = [
  {
    href: '/create/post',
    icon: Pencil,
    title: 'Create Post',
    description: 'Share updates or announcements.',
  },
  {
    href: '/create/verify',
    icon: ShieldCheck,
    title: 'Verify Item',
    description: 'Submit docs or report lost / found.',
  },
  {
    href: '/create/directory',
    icon: Landmark,
    title: 'Add Directory',
    description: 'Add or update a public listing.',
  },
  {
    href: '/create/help',
    icon: AlertTriangle,
    title: 'Quick Help',
    description: 'One-tap urgent help.',
  },
] as const;
