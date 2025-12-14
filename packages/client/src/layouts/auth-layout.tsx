import { ModeToggle } from '@/components/mode-toggle';
import { Outlet } from 'react-router-dom';

const AuthLayout = () => {
  return (
    <div className="grid place-items-center w-full p-4  min-h-screen gap-0">
      <ModeToggle align="end" />
      <Outlet />
    </div>
  );
};

export default AuthLayout;
