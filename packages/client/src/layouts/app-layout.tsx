import { AppSidebar } from '@/components/app-sidebar';
import { AppHeader } from '@/components/app-header';
import { SidebarInset, SidebarProvider } from '@/components/ui/sidebar';
import { Outlet } from 'react-router-dom';
import { authClient } from '@/lib/auth-client';
import '@/app.css';

function AppLayout() {
  const { data, isPending } = authClient.useSession();

  if (isPending) return <p>Loading...</p>;

  return (
    <SidebarProvider>
      {data?.session && <AppSidebar />}
      <SidebarInset>
        <AppHeader />
        <div className="sm:p-2 grid place-items-center">
          <Outlet />
        </div>
      </SidebarInset>
    </SidebarProvider>
  );
}

export default AppLayout;
