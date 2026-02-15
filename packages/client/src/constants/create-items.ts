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
  color: string;
};

export const colorClasses: Record<string, { badge: string; icon: string }> = {
  emerald: { badge: 'bg-emerald-300', icon: 'text-emerald-300' },
  sky: { badge: 'bg-sky-300', icon: 'text-sky-300' },
  indigo: { badge: 'bg-indigo-300', icon: 'text-indigo-300' },
  amber: { badge: 'bg-amber-300', icon: 'text-amber-400' },
};

export const CREATE_ITEMS: MenuItem[] = [
  {
    href: '#',
    icon: Edit3,
    title: 'Create post',
    description: 'Share updates or announcements.',
    label: 'Recommended',
    color: 'emerald', // success / positive action [web:6]
  },
  {
    href: '#',
    icon: ShieldCheck,
    title: 'Verify item',
    description: 'Submit docs or report lost / found.',
    label: 'Trusted',
    color: 'sky', // trust / verification, cooler blue-green [web:7]
  },
  {
    href: '#',
    icon: Landmark,
    title: 'Directory entry',
    description: 'Add or update a public listing.',
    label: 'Org / Admin',
    color: 'indigo',
  },
  {
    href: '#',
    icon: AlertTriangle,
    title: 'Quick emergency',
    description: 'One-tap urgent help.',
    label: 'Soon',
    color: 'amber',
  },
] as const;
