import type { CategoriesSelectItem } from '@/types/category-select-item';
import {
  Car,
  Circle,
  Cpu,
  DollarSign,
  FileText,
  PawPrint,
  Users,
} from 'lucide-react';

export const postCategoriesSelectItems: CategoriesSelectItem[] = [
  {
    value: 'all',
    label: 'All',
    icon: FileText,
    className: 'text-blue-400',
  },
  {
    value: 'documents',
    label: 'Documents',
    icon: FileText,
    className: 'text-blue-400',
  },
  {
    value: 'electronics',
    label: 'Electronics',
    icon: Cpu,
    className: 'text-purple-400',
  },
  {
    value: 'money',
    label: 'Money',
    icon: DollarSign,
    className: 'text-green-400',
  },
  { value: 'people', label: 'People', icon: Users, className: 'text-pink-400' },
  {
    value: 'animals',
    label: 'Animals',
    icon: PawPrint,
    className: 'text-orange-400',
  },
  {
    value: 'vehicles',
    label: 'Vehicles',
    icon: Car,
    className: 'text-red-400',
  },
  {
    value: 'other',
    label: 'Other',
    icon: Circle,
    className: 'text-gray-400',
  },
];

export const directoryCategoriesSelectItems: CategoriesSelectItem[] = [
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
