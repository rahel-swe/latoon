'use client';

import {
  SidebarGroup,
  SidebarGroupContent,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from '@latoon/ui/components/sidebar';
import { type LucideIcon } from 'lucide-react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

export function NavMain({
  items,
}: {
  items: {
    title: string;
    url: string;
    icon?: LucideIcon;
  }[];
}) {
  const pathname = usePathname();

  const isNavLinkActive = (url: string) => pathname.split('/').pop() === url;

  return (
    <SidebarGroup>
      <SidebarGroupContent>
        <SidebarMenu>
          {items.map(({ icon: Icon, title, url }, idx) => (
            <SidebarMenuItem key={idx}>
              <Link href={url}>
                <SidebarMenuButton
                  isActive={isNavLinkActive(url)}
                  tooltip={title}
                >
                  {Icon && (
                    <Icon
                      className={isNavLinkActive(url) ? 'text-primary' : ''}
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2.3}
                    />
                  )}
                  <span>{title}</span>
                </SidebarMenuButton>
              </Link>
            </SidebarMenuItem>
          ))}
        </SidebarMenu>
      </SidebarGroupContent>
    </SidebarGroup>
  );
}
