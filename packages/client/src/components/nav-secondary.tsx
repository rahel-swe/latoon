import {
  SidebarGroup,
  SidebarGroupContent,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from '@/components/ui/sidebar';
import { CircleQuestionMark } from 'lucide-react';
import { NavLink, useLocation } from 'react-router-dom';

export function NavSecondary() {
  const { pathname } = useLocation();
  const isNavLinkActive = (url: string) =>
    pathname.split('/').pop() === url ? true : false;

  return (
    <SidebarGroup>
      <SidebarGroupContent className="">
        <SidebarMenu>
          <NavLink to={'/get-help'} viewTransition>
            <SidebarMenuItem>
              <SidebarMenuButton
                isActive={isNavLinkActive('get-help')}
                tooltip={'Help & Support'}
              >
                <CircleQuestionMark
                  className={`${isNavLinkActive('get-help') && 'text-primary'}`}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2.3}
                />
                <span>Help & Support</span>
              </SidebarMenuButton>
            </SidebarMenuItem>
          </NavLink>
        </SidebarMenu>
      </SidebarGroupContent>
    </SidebarGroup>
  );
}
