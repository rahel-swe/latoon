import {
  Edit3,
  ShieldCheck,
  Landmark,
  AlertTriangle,
  LucideIcon,
} from 'lucide-react';

export type IconColor = 'emerald' | 'sky' | 'indigo' | 'amber';

export type MenuItem = {
  href: string;
  icon: LucideIcon;
  title: string;
  description: string;
  color: IconColor;
};

export const colorClasses = {
  emerald: 'text-emerald-300',
  sky: 'text-sky-300',
  indigo: 'text-indigo-300',
  amber: 'text-amber-400',
} as const;

export const CREATE_ITEMS: MenuItem[] = [
  {
    href: '#',
    icon: Edit3,
    title: 'Post',
    description: 'Share updates or announcements.',
    color: 'emerald',
  },
  {
    href: '#',
    icon: ShieldCheck,
    title: 'Verify',
    description: 'Submit docs or report lost / found.',
    color: 'sky',
  },
  {
    href: '#',
    icon: Landmark,
    title: 'Directory',
    description: 'Add or update a public listing.',
    color: 'indigo',
  },
  {
    href: '#',
    icon: AlertTriangle,
    title: 'Emergency',
    description: 'One-tap urgent help.',
    color: 'amber',
  },
] as const;
