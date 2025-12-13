import { Outlet } from 'react-router-dom';

const RootLayout = () => {
  return (
    <div className="p-4 grid place-items-center min-h-screen gap-8">
      <Outlet />
    </div>
  );
};

export default RootLayout;
