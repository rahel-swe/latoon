import { DirectoryCategoryType } from "@contracts/shared/types/directory-types";
import { EventType } from "@contracts/shared/types/post-types";
import {
  AlertCircle,
  Bell,
  FileText,
  HelpCircle,
  Info,
  LifeBuoy,
  Users,
} from "lucide-react";

type FilterOptionValue = "all" | EventType | DirectoryCategoryType;

export type SingleSelectFilterOption = {
  value: FilterOptionValue;
  label: string;
  icon?: React.ElementType;
  className?: string;
};

export const postTypeOptions: SingleSelectFilterOption[] = [
  {
    value: "all",
    label: "All",
    icon: FileText,
    className: "text-gray-500",
  },
  {
    value: "announcement",
    label: "Announcement",
    icon: AlertCircle,
    className: "text-red-400",
  },
  {
    value: "offer_help",
    label: "Offer Help",
    icon: LifeBuoy,
    className: "text-green-400",
  },
  {
    value: "event",
    label: "Event",
    icon: Info,
    className: "text-blue-400",
  },
  {
    value: "traffic",
    label: "Traffic",
    icon: HelpCircle,
    className: "text-yellow-400",
  },
  {
    value: "info",
    label: "Info",
    icon: Users,
    className: "text-purple-400",
  },
  {
    value: "safety_notice",
    label: "Safety Notice",
    icon: Bell,
    className: "text-red-600",
  },
  {
    value: "news",
    label: "News",
    icon: FileText,
    className: "text-blue-600",
  },
];

export const directoryCategoriesSelectItems: SingleSelectFilterOption[] = [
  {
    label: "All",
    value: "all",
  },
  {
    label: "Police Office",
    value: "police-office",
  },
  {
    label: "School",
    value: "school",
  },
  {
    label: "University",
    value: "university",
  },
  {
    label: "Fire Department",
    value: "fire-department",
  },
  {
    label: "Hospital",
    value: "hospital",
  },
  {
    label: "Government Office",
    value: "government-office",
  },
  {
    label: "Library",
    value: "library",
  },
  {
    label: "Transportation",
    value: "transportation",
  },
  {
    label: "Utility Service",
    value: "utility-service",
  },
  {
    label: "Emergency Hotline",
    value: "emergency-hotline",
  },
  {
    label: "Other",
    value: "other",
  },
];
