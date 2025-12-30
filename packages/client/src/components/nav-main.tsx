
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
      <SidebarGroupContent className="flex flex-col gap-2">
        <SidebarMenu>
          {items.map((item, idx) => (
            <NavLink to={item.url} key={idx}>
              <SidebarMenuItem key={item.title}>
                <SidebarMenuButton
                  isActive={isNavLinkActive(item.url)}
                  tooltip={item.title}
                  className="cursor-pointer"
                >
                  {item.icon && (
                    <item.icon
                      className={`${
                        isNavLinkActive(item.url) && 'text-primary'
                      }`}
                    />
                  )}
                  <span>{item.title}</span>
                </SidebarMenuButton>
              </SidebarMenuItem>
            </NavLink>
          ))}
        </SidebarMenu>
      </SidebarGroupContent>
    </SidebarGroup>
  );
}
