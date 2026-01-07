import { AppSidebar } from '@/components/app-sidebar';
import { AppHeader } from '@/components/app-header';
import { SidebarInset, SidebarProvider } from '@/components/ui/sidebar';
import { Outlet } from 'react-router-dom';
import { authClient } from '@/lib/auth-client';
import '@/app.css';
import { AppSkeleton } from '@/components/skeletons/app-skeleton';
import { Suspense } from 'react';
import PostCardSkeleton from '@/components/skeletons/post-card-sckeleton';

function AppLayout() {
  const { data, isPending } = authClient.useSession();

  if (isPending) return <AppSkeleton />;

  return (
    <SidebarProvider>
      {data?.user && <AppSidebar />}
      <SidebarInset>
        <AppHeader user={data?.user} />
        <main>
          <Suspense fallback={<PostCardSkeleton />}>
            <Outlet />
          </Suspense>
        </main>
      </SidebarInset>
    </SidebarProvider>
  );
}

export default AppLayout;
