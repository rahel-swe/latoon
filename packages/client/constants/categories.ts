import type { FilterOption } from '@/types/category-select-item';
import { PostType } from '@contracts/shared/types/post-types';
import {
  AlertCircle,
  Bell,
  Car,
  Circle,
  Cpu,
  DollarSign,
  FileText,
  HelpCircle,
  Info,
  LifeBuoy,
  PawPrint,
  Users,
} from 'lucide-react';

export const postTypeOptions: FilterOption[] = [
  {
    value: 'all',
    label: 'All',
    icon: FileText,
    className: 'text-gray-500',
  },
  {
    value: 'lost',
    label: 'Lost',
    icon: AlertCircle,
    className: 'text-red-400',
  },
  {
    value: 'found',
    label: 'Found',
    icon: LifeBuoy,
    className: 'text-green-400',
  },
  {
    value: 'notice',
    label: 'Notice',
    icon: Info,
    className: 'text-blue-400',
  },
  {
    value: 'help_request',
    label: 'Help Request',
    icon: HelpCircle,
    className: 'text-yellow-400',
  },
  {
    value: 'help_offer',
    label: 'Help Offer',
    icon: Users,
    className: 'text-purple-400',
  },
  {
    value: 'emergency',
    label: 'Emergency',
    icon: Bell,
    className: 'text-red-600',
  },
  {
    value: 'news',
    label: 'News',
    icon: FileText,
    className: 'text-blue-600',
  },
];

export const directoryCategoriesSelectItems: FilterOption[] = [
  {
    label: 'All',
    value: 'all',
  },
  {
    label: 'Police Office',
    value: 'police-office',
  },
  {
    label: 'School',
    value: 'school',
  },
  {
    label: 'University',
    value: 'university',
  },
  {
    label: 'Fire Department',
    value: 'fire-department',
  },
  {
    label: 'Hospital',
    value: 'hospital',
  },
  {
    label: 'Government Office',
    value: 'government-office',
  },
  {
    label: 'Library',
    value: 'library',
  },
  {
    label: 'Transportation',
    value: 'transportation',
  },
  {
    label: 'Utility Service',
    value: 'utility-service',
  },
  {
    label: 'Emergency Hotline',
    value: 'emergency-hotline',
  },
  {
    label: 'Other',
    value: 'other',
  },
];
