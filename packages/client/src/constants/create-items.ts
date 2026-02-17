import {
  Edit3,
  ShieldCheck,
  Landmark,
  AlertTriangle,
  LucideIcon,
  PencilLine,
  Pencil,
} from 'lucide-react';

export type MenuItem = {
  href: string;
  icon: LucideIcon;
  title: string;
  description: string;
};

export const CREATE_ITEMS: MenuItem[] = [
  {
    href: '#',
    icon: Pencil,
    title: 'Create Post',
    description: 'Share updates or announcements.',
  },
  {
    href: '#',
    icon: ShieldCheck,
    title: 'Verify Item',
    description: 'Submit docs or report lost / found.',
  },
  {
    href: '#',
    icon: Landmark,
    title: 'Add Directory',
    description: 'Add or update a public listing.',
  },
  {
    href: '#',
    icon: AlertTriangle,
    title: 'Quick Help',
    description: 'One-tap urgent help.',
  },
] as const;
