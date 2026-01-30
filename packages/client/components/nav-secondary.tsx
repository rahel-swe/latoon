'use client';

import {
  SidebarGroup,
  SidebarGroupContent,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from '@latoon/ui/components/sidebar';
import { CircleQuestionMark } from 'lucide-react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

export function NavSecondary() {
  const pathname = usePathname();
  const isNavLinkActive = (url: string) => pathname.split('/').pop() === url;

  return (
    <SidebarGroup>
      <SidebarGroupContent>
        <SidebarMenu>
          <SidebarMenuItem>
            <Link href="/get-help">
              <SidebarMenuButton
                isActive={isNavLinkActive('get-help')}
                tooltip="Help & Support"
              >
                <CircleQuestionMark
                  className={isNavLinkActive('get-help') ? 'text-primary' : ''}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2.3}
                />
                <span>Help & Support</span>
              </SidebarMenuButton>
            </Link>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarGroupContent>
    </SidebarGroup>
  );
}
