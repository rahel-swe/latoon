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
  type: CreateType;
};

export const CREATE_ITEMS: MenuItem[] = [
  {
    href: '/create/post/new',
    icon: Pencil,
    type: 'post',
  },
  {
    href: '/create/verify/new',
    icon: ShieldCheck,
    type: 'verify',
  },
  {
    href: '/create/directory/new',
    icon: Landmark,
    type: 'directory',
  },
  {
    href: '/create/help/new',
    icon: AlertTriangle,
    type: 'help',
  },
] as const;
