import { NavMain } from '@/components/nav-main';
import { NavSecondary } from '@/components/nav-secondary';

import {
  Sidebar,
  SidebarContent,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarSeparator,
} from '@/components/ui/sidebar';
import { SIDEBAR_ITEMS } from '@/constants/tabs-and-sidebar';
import AppLogo from './app-logo';

export function AppSidebar({ ...props }: React.ComponentProps<typeof Sidebar>) {
  return (
    <Sidebar collapsible="icon" variant="inset" {...props}>
      <SidebarHeader className="mt-1">
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton asChild className=" ">
              <AppLogo title="Latoon" showTitle={true} />
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarHeader>
      <SidebarSeparator className="mt-2 ml-0" />
      <SidebarContent className="justify-between scrollbar-hide">
        <NavMain items={SIDEBAR_ITEMS.navMain} />
        <NavSecondary />
      </SidebarContent>
    </Sidebar>
  );
}
