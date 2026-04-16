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
   bgColor: string;
}[] = [
   {
      key: 'traffic',
      icon: Car,
      iconColor: 'text-red-400',
      bgColor: 'bg-red-300',
   },
   {
      key: 'announcement',
      icon: Bell,
      iconColor: 'text-blue-300',
      bgColor: 'bg-blue-300',
   },
   {
      key: 'news',
      icon: FileText,
      iconColor: 'text-gray-500',
      bgColor: 'bg-gray-300',
   },
   {
      key: 'event',
      icon: CalendarDays,
      iconColor: 'text-purple-400',
      bgColor: 'bg-purple-300',
   },
   {
      key: 'service_update',
      icon: Wrench,
      iconColor: 'text-teal-400',
      bgColor: 'bg-teal-300',
   },
   {
      key: 'safety_notice',
      icon: AlertCircle,
      iconColor: 'text-yellow-300',
      bgColor: 'bg-yellow-200',
   },
   {
      key: 'question',
      icon: CircleHelp,
      iconColor: 'text-indigo-300',
      bgColor: 'bg-indigo-200',
   },
   {
      key: 'offer_help',
      icon: HandHeart,
      iconColor: 'text-green-400',
      bgColor: 'bg-green-300',
   },
   {
      key: 'market',
      icon: Store,
      iconColor: 'text-orange-300',
      bgColor: 'bg-orange-300',
   },
   {
      key: 'community_report',
      icon: Image,
      iconColor: 'text-pink-400',
      bgColor: 'bg-pink-300',
   },
   {
      key: 'info',
      icon: Lightbulb,
      iconColor: 'text-yellow-300',
      bgColor: 'bg-yellow-200',
   },
] as const;

export const EVENT_TYPE_BY_KEY = Object.fromEntries(
   EVENT_TYPES_OPTIONS.map((item) => [item.key, item])
);
