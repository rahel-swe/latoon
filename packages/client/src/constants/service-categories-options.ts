import { ServiceCategoryType } from '@contracts/shared/types/service-type';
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

export const SERVICE_CATEGORY_OPTIONS: {
   key: ServiceCategoryType;
   icon: LucideIcon;
   color: string;
   bgColor: string;
}[] = [
   {
      key: 'school',
      icon: GraduationCap,
      color: 'text-blue-400',
      bgColor: 'bg-blue-200/70',
   },
   {
      key: 'university',
      icon: Building2,
      color: 'text-indigo-400',
      bgColor: 'bg-indigo-200/70',
   },
   {
      key: 'police-office',
      icon: Shield,
      color: 'text-sky-400',
      bgColor: 'bg-sky-200/70',
   },
   {
      key: 'fire-department',
      icon: Flame,
      color: 'text-red-400',
      bgColor: 'bg-red-200/70',
   },
   {
      key: 'hospital',
      icon: Hospital,
      color: 'text-rose-400',
      bgColor: 'bg-rose-200/70',
   },
   {
      key: 'government-office',
      icon: Landmark,
      color: 'text-stone-400',
      bgColor: 'bg-stone-200/70',
   },
   {
      key: 'library',
      icon: Library,
      color: 'text-amber-400',
      bgColor: 'bg-amber-200/70',
   },
   {
      key: 'transportation',
      icon: Bus,
      color: 'text-emerald-400',
      bgColor: 'bg-emerald-200/70',
   },
   {
      key: 'utility-service',
      icon: Wrench,
      color: 'text-slate-400',
      bgColor: 'bg-slate-200/70',
   },
   {
      key: 'emergency-hotline',
      icon: PhoneCall,
      color: 'text-orange-400',
      bgColor: 'bg-orange-200/70',
   },
   {
      key: 'health-center',
      icon: HeartPulse,
      color: 'text-pink-400',
      bgColor: 'bg-pink-200/70',
   },
   {
      key: 'sports-center',
      icon: Dumbbell,
      color: 'text-lime-400',
      bgColor: 'bg-lime-200/70',
   },
   {
      key: 'education-center',
      icon: BookOpen,
      color: 'text-cyan-400',
      bgColor: 'bg-cyan-200/70',
   },
   {
      key: 'other',
      icon: MoreHorizontal,
      color: 'text-gray-400',
      bgColor: 'bg-gray-200/70',
   },
] as const;

export const SERVICE_CATEGORY_BY_KEY = Object.fromEntries(
   SERVICE_CATEGORY_OPTIONS.map((item) => [item.key, item])
);
