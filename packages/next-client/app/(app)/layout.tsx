'use client';

import { SidebarProvider, SidebarInset } from '@latoon/ui/components/sidebar';
import { AppHeader } from '@/components/app-header';
import { AppSidebar } from '@/components/app-sidebar';
import { Suspense } from 'react';
import PostCardSkeleton from '@/components/skeletons/post-card-sckeleton';
import { authClient } from '@/lib/auth-client';
import { AppSkeleton } from '@/components/skeletons/app-skeleton';

export default function AppLayout({ children }: { children: React.ReactNode }) {
  const { isPending, data } = authClient.useSession();

  if (isPending) return <AppSkeleton />;

  return (
    <SidebarProvider>
      {/* Uncomment when you want the sidebar */}
      {/* <AppSidebar /> */}
      <SidebarInset>
        <AppHeader user={data?.user} />
        <main className="flex-1 relative overflow-clip w-full">
          <Suspense fallback={<PostCardSkeleton />}>{children}</Suspense>
        </main>
      </SidebarInset>
    </SidebarProvider>
  );
}
