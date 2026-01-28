'use client';

import { SidebarProvider, SidebarInset } from '@latoon/ui/components/sidebar';
import { AppHeader } from '@/components/app-header';
import { AppSidebar } from '@/components/app-sidebar';
import { Suspense } from 'react';
import PostCardSkeleton from '@/components/skeletons/post-card-sckeleton';

export default function AppLayout({ children }: { children: React.ReactNode }) {
  return (
    <SidebarProvider>
      {/* Uncomment when you want the sidebar */}
      {/* <AppSidebar /> */}
      <SidebarInset>
        <AppHeader />
        <main className="flex-1 relative overflow-clip w-full">
          <Suspense fallback={<PostCardSkeleton />}>{children}</Suspense>
        </main>
      </SidebarInset>
    </SidebarProvider>
  );
}
