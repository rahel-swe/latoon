import { AppSidebar } from '@/components/app-sidebar';
import { AppHeader } from '@/components/app-header';
import { SidebarInset, SidebarProvider } from '@/components/ui/sidebar';
import { Outlet } from 'react-router-dom';

function AppLayout() {
  const user = false;

  return (
    <SidebarProvider>
      {!user && <AppSidebar />}
      <SidebarInset>
        <AppHeader />
        <div className="@container/main">
          <h1 className="text-3xl p-2">Main app</h1>
          <Outlet />
        </div>
      </SidebarInset>
    </SidebarProvider>
  );
}

export default AppLayout;
