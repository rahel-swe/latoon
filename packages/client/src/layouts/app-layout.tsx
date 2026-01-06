import { AppSidebar } from '@/components/app-sidebar';
import { AppHeader } from '@/components/app-header';
import { SidebarInset, SidebarProvider } from '@/components/ui/sidebar';
import { Outlet } from 'react-router-dom';
import { authClient } from '@/lib/auth-client';
import '@/app.css';
import { AppSkeleton } from '@/components/skeletons/app-skeleton';
import { Suspense } from 'react';

function AppLayout() {
  const { data, isPending } = authClient.useSession();

  if (isPending) return <AppSkeleton />;

  return (
    <SidebarProvider>
      {data?.user && <AppSidebar />}
      <SidebarInset>
        <AppHeader user={data?.user} />
        <main className="sm:p-2">
          <Suspense fallback={<AppSkeleton />}>
            <Outlet />
          </Suspense>
        </main>
      </SidebarInset>
    </SidebarProvider>
  );
}

export default AppLayout;
