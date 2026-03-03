import { EventType } from "@contracts/shared/types/post-types";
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
} from "lucide-react";

export const EVENT_TYPES_ITEMS: {
  key: EventType;
  icon: LucideIcon;
  bgColor: string;
  textColor: string;
  classHover: string;
}[] = [
  {
    key: "traffic",
    icon: Car,
    bgColor: "bg-red-300",
    textColor: "text-red-400",
    classHover: "hover:bg-red-400",
  },
  {
    key: "announcement",
    icon: Bell,
    bgColor: "bg-blue-300",
    textColor: "text-blue-300",
    classHover: "hover:bg-blue-400",
  },
  {
    key: "news",
    icon: FileText,
    bgColor: "bg-gray-300",
    textColor: "text-gray-500",
    classHover: "hover:bg-gray-400",
  },
  {
    key: "event",
    icon: CalendarDays,
    bgColor: "bg-purple-300",
    textColor: "text-purple-400",
    classHover: "hover:bg-purple-400",
  },
  {
    key: "service_update",
    icon: Wrench,
    bgColor: "bg-teal-300",
    textColor: "text-teal-400",
    classHover: "hover:bg-teal-400",
  },
  {
    key: "safety_notice",
    icon: AlertCircle,
    bgColor: "bg-yellow-200",
    textColor: "text-yellow-300",
    classHover: "hover:bg-yellow-400",
  },
  {
    key: "question",
    icon: CircleHelp,
    bgColor: "bg-indigo-200",
    textColor: "text-indigo-300",
    classHover: "hover:bg-indigo-400",
  },
  {
    key: "offer_help",
    icon: HandHeart,
    bgColor: "bg-green-300",
    textColor: "text-green-400",
    classHover: "hover:bg-green-400",
  },
  {
    key: "market",
    icon: Store,
    bgColor: "bg-orange-300",
    textColor: "text-orange-300",
    classHover: "hover:bg-orange-400",
  },
  {
    key: "community_report",
    icon: Image,
    bgColor: "bg-pink-300",
    textColor: "text-pink-400",
    classHover: "hover:bg-pink-400",
  },
  {
    key: "info",
    icon: Lightbulb,
    bgColor: "bg-yellow-200",
    textColor: "text-yellow-300",
    classHover: "hover:bg-yellow-300",
  },
] as const;

export const EVENT_TYPE_BY_KEY = Object.fromEntries(
  EVENT_TYPES_ITEMS.map((item) => [item.key, item]),
);
