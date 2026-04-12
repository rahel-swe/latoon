import {
  GraduationCap,
  Building2,
  Shield,
  Flame,
  Hospital,
  Landmark,
  Library,
  Bus,
  Wrench,
  PhoneCall,
  HeartPulse,
  Dumbbell,
  BookOpen,
  MoreHorizontal,
  LucideIcon,
} from 'lucide-react';

import { ServiceCategoryType } from '@contracts/shared/types/service-type';

export const SERVICE_CATEGORY_OPTIONS: {
  key: ServiceCategoryType;
  icon: LucideIcon;
  iconColor: string;
}[] = [
  {
    key: 'school',
    icon: GraduationCap,
    iconColor: 'text-blue-400',
  },
  {
    key: 'university',
    icon: Building2,
    iconColor: 'text-indigo-400',
  },
  {
    key: 'police-office',
    icon: Shield,
    iconColor: 'text-sky-400',
  },
  {
    key: 'fire-department',
    icon: Flame,
    iconColor: 'text-red-400',
  },
  {
    key: 'hospital',
    icon: Hospital,
    iconColor: 'text-rose-400',
  },
  {
    key: 'government-office',
    icon: Landmark,
    iconColor: 'text-stone-400',
  },
  {
    key: 'library',
    icon: Library,
    iconColor: 'text-amber-400',
  },
  {
    key: 'transportation',
    icon: Bus,
    iconColor: 'text-emerald-400',
  },
  {
    key: 'utility-service',
    icon: Wrench,
    iconColor: 'text-slate-400',
  },
  {
    key: 'emergency-hotline',
    icon: PhoneCall,
    iconColor: 'text-orange-400',
  },
  {
    key: 'health-center',
    icon: HeartPulse,
    iconColor: 'text-pink-400',
  },
  {
    key: 'sports-center',
    icon: Dumbbell,
    iconColor: 'text-lime-400',
  },
  {
    key: 'education-center',
    icon: BookOpen,
    iconColor: 'text-cyan-400',
  },
  {
    key: 'other',
    icon: MoreHorizontal,
    iconColor: 'text-gray-400',
  },
] as const;

export const SERVICE_CATEGORY_BY_KEY = Object.fromEntries(
  SERVICE_CATEGORY_OPTIONS.map((item) => [item.key, item]),
);
