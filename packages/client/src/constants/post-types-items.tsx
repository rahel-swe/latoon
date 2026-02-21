import { PostType } from '@contracts/shared/types/post-types';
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

export const POST_TYPES_ITEMS: {
  key: PostType;
  label: string;
  desc: string;
  icon: LucideIcon;
  bgColor: string;
  textColor: string;
  classHover: string;
}[] = [
  {
    key: 'traffic',
    label: 'Traffic',
    desc: 'Road closures, jams, accidents',
    icon: Car,
    bgColor: 'bg-red-300',
    textColor: 'text-red-400',
    classHover: 'hover:bg-red-400',
  },
  {
    key: 'announcement',
    label: 'Announcement',
    desc: 'Official notices & authority messages',
    icon: Bell,
    bgColor: 'bg-blue-300',
    textColor: 'text-blue-300',
    classHover: 'hover:bg-blue-400',
  },
  {
    key: 'news',
    label: 'News',
    desc: 'Local news updates (non-official)',
    icon: FileText,
    bgColor: 'bg-gray-300',
    textColor: 'text-gray-500',
    classHover: 'hover:bg-gray-400',
  },
  {
    key: 'event',
    label: 'Event',
    desc: 'Meetups & gatherings',
    icon: CalendarDays,
    bgColor: 'bg-purple-300',
    textColor: 'text-purple-400',
    classHover: 'hover:bg-purple-400',
  },
  {
    key: 'service_update',
    label: 'Service Update',
    desc: 'Utilities & public services',
    icon: Wrench,
    bgColor: 'bg-teal-300',
    textColor: 'text-teal-400',
    classHover: 'hover:bg-teal-400',
  },
  {
    key: 'safety_notice',
    label: 'Safety Notice',
    desc: 'Non-emergency safety advisories',
    icon: AlertCircle,
    bgColor: 'bg-yellow-200',
    textColor: 'text-yellow-300',
    classHover: 'hover:bg-yellow-400',
  },
  {
    key: 'question',
    label: 'Question',
    desc: 'Ask for info / request help',
    icon: CircleHelp,
    bgColor: 'bg-indigo-200',
    textColor: 'text-indigo-300',
    classHover: 'hover:bg-indigo-400',
  },
  {
    key: 'offer_help',
    label: 'Offer Help',
    desc: 'Volunteers & support offers (non-emergency)',
    icon: HandHeart,
    bgColor: 'bg-green-300',
    textColor: 'text-green-400',
    classHover: 'hover:bg-green-400',
  },
  {
    key: 'market',
    label: 'For Sale',
    desc: 'Buy/sell/swap locally',
    icon: Store,
    bgColor: 'bg-orange-300',
    textColor: 'text-orange-300',
    classHover: 'hover:bg-orange-400',
  },
  {
    key: 'community_report',
    label: 'Community Report',
    desc: 'Photos & local updates',
    icon: Image,
    bgColor: 'bg-pink-300',
    textColor: 'text-pink-400',
    classHover: 'hover:bg-pink-400',
  },
  {
    key: 'info',
    label: 'Info / Tip',
    desc: 'Short tips & one-line info',
    icon: Lightbulb,
    bgColor: 'bg-yellow-200',
    textColor: 'text-yellow-300',
    classHover: 'hover:bg-yellow-300',
  },
] as const;

export const POST_TYPE_BY_KEY = Object.fromEntries(
    POST_TYPES_ITEMS.map((item) => [item.key, item]),
  );
