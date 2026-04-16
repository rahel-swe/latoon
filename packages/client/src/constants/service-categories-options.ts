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
}[] = [
   { key: 'school', icon: GraduationCap, color: 'text-blue-400' },
   { key: 'university', icon: Building2, color: 'text-indigo-400' },
   { key: 'police-office', icon: Shield, color: 'text-sky-400' },
   { key: 'fire-department', icon: Flame, color: 'text-red-400' },
   { key: 'hospital', icon: Hospital, color: 'text-rose-400' },
   { key: 'government-office', icon: Landmark, color: 'text-stone-400' },
   { key: 'library', icon: Library, color: 'text-amber-400' },
   { key: 'transportation', icon: Bus, color: 'text-emerald-400' },
   { key: 'utility-service', icon: Wrench, color: 'text-slate-400' },
   { key: 'emergency-hotline', icon: PhoneCall, color: 'text-orange-400' },
   { key: 'health-center', icon: HeartPulse, color: 'text-pink-400' },
   { key: 'sports-center', icon: Dumbbell, color: 'text-lime-400' },
   { key: 'education-center', icon: BookOpen, color: 'text-cyan-400' },
   { key: 'other', icon: MoreHorizontal, color: 'text-gray-400' },
] as const;

export const SERVICE_CATEGORY_BY_KEY = Object.fromEntries(
   SERVICE_CATEGORY_OPTIONS.map((item) => [item.key, item])
);
