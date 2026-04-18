import {
   BookmarkCheck,
   CircleGauge,
   CircleHelp,
   Droplets,
   Home,
   LifeBuoy,
   LucideIcon,
   Map,
   Newspaper,
   UserCog,
} from 'lucide-react';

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

   { value: 'service', to: '/service', icon: LifeBuoy },

   { value: 'dashboard', to: '/dashboard', icon: CircleGauge },

   { value: 'admin', to: '/admin', icon: UserCog },
   { value: 'saved-items', to: '/saved-items', icon: BookmarkCheck },
   { value: 'help-support', to: '/help-support', icon: CircleHelp },
];

export const TABS_ITEMS: {
   value: Tabs;
   to: string;
   icon: LucideIcon;
}[] = [
   { value: 'posts', to: '/feed?view=posts', icon: Home },
   { value: 'map', to: '/feed?view=map', icon: Map },
   {
      value: 'help',
      to: '/help',
      icon: Droplets,
   },
   { value: 'service', to: '/service', icon: LifeBuoy },
];
