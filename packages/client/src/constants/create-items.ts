import {
  ShieldCheck,
  Landmark,
  AlertTriangle,
  LucideIcon,
  Pencil,
} from 'lucide-react';

export type CreateType = 'post' | 'verify' | 'directory' | 'help';

type MenuItem = {
  href: `/create/${CreateType}/new`;
  icon: LucideIcon;
  title: string;
  description: string;
};

export const CREATE_ITEMS: MenuItem[] = [
  {
    href: '/create/post/new',
    icon: Pencil,
    title: 'Create Post',
    description: 'Share updates or announcements.',
  },
  {
    href: '/create/verify/new',
    icon: ShieldCheck,
    title: 'Verify Item',
    description: 'Submit docs or report lost / found.',
  },
  {
    href: '/create/directory/new',
    icon: Landmark,
    title: 'Add Directory',
    description: 'Add or update a public listing.',
  },
  {
    href: '/create/help/new',
    icon: AlertTriangle,
    title: 'Quick Help',
    description: 'One-tap urgent help.',
  },
] as const;
