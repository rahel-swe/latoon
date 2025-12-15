import { AppSidebar } from '@/components/app-sidebar';
import { AppHeader } from '@/components/app-header';
import { SidebarInset, SidebarProvider } from '@/components/ui/sidebar';
import { Outlet } from 'react-router-dom';
import { authClient } from '@/lib/auth-client';

function AppLayout() {
  const { data } = authClient.useSession();

  return (
    <SidebarProvider>
      {!data?.session && <AppSidebar />}
      <SidebarInset>
        <AppHeader />
        <div className="@container/main p-2 grid place-items-center">
          <Outlet />
        </div>
      </SidebarInset>
    </SidebarProvider>
  );
}

export default AppLayout;
