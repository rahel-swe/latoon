import { Outlet } from 'react-router-dom';

function AppLayout() {
  return (
    <div className="grid place-items-center h-dvh">
      <h1 className="text-3xl">Main App Layout</h1>
      <Outlet />
    </div>
  );
}

export default AppLayout;
