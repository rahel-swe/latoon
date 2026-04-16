import {
   BookmarkCheck,
   BookOpenText,
   CircleGauge,
   CircleHelp,
   Droplets,
   LifeBuoy,
   LucideIcon,
   Map,
   Newspaper,
   Settings,
   UserCog,
} from 'lucide-react';
import { HomeIcon } from './home-icon';
import { StatusIcon } from './status-icon';

export type Tabs =
   | 'posts'
   | 'map'
   | 'help'
   | 'status'
   | 'learn'
   | 'service'
   | 'admin'
   | 'profile'
   | 'dashboard'
   | 'settings'
   | 'help-support'
   | 'saved-items';

export const SIDEBAR_ITEMS: {
   value: Tabs;
   to: string;
   icon: LucideIcon;
}[] = [
   { value: 'posts', to: '/feed', icon: Newspaper },

   { value: 'help', to: '/help', icon: Droplets },

   { value: 'learn', to: '/learn', icon: BookOpenText },
   { value: 'service', to: '/service', icon: LifeBuoy },

   { value: 'dashboard', to: '/dashboard', icon: CircleGauge },

   { value: 'admin', to: '/admin', icon: UserCog },
   { value: 'saved-items', to: '/saved-items', icon: BookmarkCheck },
   { value: 'help-support', to: '/help-support', icon: CircleHelp },

   // { value: "settings", to: "/settings", icon: Settings },
];

export const TABS_ITEMS: {
   value: Tabs;
   to: string;
   icon: LucideIcon;
}[] = [
   { value: 'posts', to: '/feed?view=posts', icon: HomeIcon },
   { value: 'map', to: '/feed?view=map', icon: Map },
   {
      value: 'help',
      to: '/help',
      icon: Droplets,
   },
   // { value: "status", to: "/status", icon: StatusIcon },
   { value: 'learn', to: '/learn', icon: BookOpenText },
   { value: 'service', to: '/service', icon: LifeBuoy },
];
