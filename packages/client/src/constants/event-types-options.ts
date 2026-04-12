import { EventType } from '@contracts/shared/types/post-type';
import {
  CalendarDays,
  Car,
  Bell,
  FileText,
  Wrench,
  AlertCircle,
  CircleHelp,
  HandHeart,
  Store,
  Image,
  Lightbulb,
  LucideIcon,
} from 'lucide-react';

export const EVENT_TYPES_OPTIONS: {
  key: EventType;
  icon: LucideIcon;
  iconColor: string;
}[] = [
  {
    key: 'traffic',
    icon: Car,
    iconColor: 'text-red-400',
  },
  {
    key: 'announcement',
    icon: Bell,
    iconColor: 'text-blue-300',
  },
  {
    key: 'news',
    icon: FileText,
    iconColor: 'text-gray-500',
  },
  {
    key: 'event',
    icon: CalendarDays,
    iconColor: 'text-purple-400',
  },
  {
    key: 'service_update',
    icon: Wrench,
    iconColor: 'text-teal-400',
  },
  {
    key: 'safety_notice',
    icon: AlertCircle,
    iconColor: 'text-yellow-300',
  },
  {
    key: 'question',
    icon: CircleHelp,
    iconColor: 'text-indigo-300',
  },
  {
    key: 'offer_help',
    icon: HandHeart,
    iconColor: 'text-green-400',
  },
  {
    key: 'market',
    icon: Store,
    iconColor: 'text-orange-300',
  },
  {
    key: 'community_report',
    icon: Image,
    iconColor: 'text-pink-400',
  },
  {
    key: 'info',
    icon: Lightbulb,
    iconColor: 'text-yellow-300',
  },
] as const;

export const EVENT_TYPE_BY_KEY = Object.fromEntries(
  EVENT_TYPES_OPTIONS.map((item) => [item.key, item]),
);
