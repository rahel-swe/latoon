import {
  SidebarGroup,
  SidebarGroupContent,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from '@/components/ui/sidebar';
import type { LucideIcon } from 'lucide-react';
import { NavLink, useLocation } from 'react-router-dom';

export function NavMain({
  items,
}: {
  items: {
    title: string;
    url: string;
    icon?: LucideIcon;
  }[];
}) {
  const { pathname } = useLocation();
  const isNavLinkActive = (url: string) =>
    pathname.split('/').pop() === url ? true : false;

  return (
    <SidebarGroup>
      <SidebarGroupContent className="">
        <SidebarMenu>
          {items.map(({ icon: Icon, title, url }, idx) => (
            <NavLink to={url} key={idx} viewTransition>
              <SidebarMenuItem key={title}>
                <SidebarMenuButton
                  isActive={isNavLinkActive(url)}
                  tooltip={title}
                >
                  {Icon && (
                    <Icon
                      className={`${isNavLinkActive(url) && 'text-primary'}`}
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2.3}
                    />
                  )}
                  <span>{title}</span>
                </SidebarMenuButton>
              </SidebarMenuItem>
            </NavLink>
          ))}
        </SidebarMenu>
      </SidebarGroupContent>
    </SidebarGroup>
  );
}
