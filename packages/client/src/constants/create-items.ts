import {
  ShieldCheck,
  Landmark,
  AlertTriangle,
  LucideIcon,
  Pencil,
} from 'lucide-react';

export type CreateType = 'post' | 'verify' | 'service' | 'help';

type MenuItem = {
  href: `/create/${CreateType}`;
  icon: LucideIcon;
  type: CreateType;
};

export const CREATE_ITEMS: MenuItem[] = [
  {
    href: '/create/post',
    icon: Pencil,
    type: 'post',
  },
  {
    href: '/create/verify',
    icon: ShieldCheck,
    type: 'verify',
  },
  {
    href: '/create/service',
    icon: Landmark,
    type: 'service',
  },
  {
    href: '/create/help',
    icon: AlertTriangle,
    type: 'help',
  },
] as const;
