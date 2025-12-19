import { type Icon } from '@tabler/icons-react';

import {
  SidebarGroup,
  SidebarGroupContent,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarSeparator,
} from '@/components/ui/sidebar';
import { NavLink, useLocation } from 'react-router-dom';
import { ModeToggle } from './mode-toggle';

export function NavMain({
  items,
}: {
  items: {
    title: string;
    url: string;
    icon?: Icon;
  }[];
}) {
  const { pathname } = useLocation();
  const isNavLinkActive = (url: string) =>
    pathname.split('/').pop() === url ? true : false;

  return (
    <SidebarGroup>
      <SidebarGroupContent className="flex flex-col gap-2">
        <SidebarSeparator />
        <SidebarMenu>
          {items.map((item) => (
            <NavLink to={item.url}>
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
          <ModeToggle />
        </SidebarMenu>
      </SidebarGroupContent>
    </SidebarGroup>
  );
}
