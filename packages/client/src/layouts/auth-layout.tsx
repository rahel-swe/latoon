import { ModeToggle } from '@/components/mode-toggle';
import { Link, Outlet } from 'react-router-dom';

const AuthLayout = () => {
  return (
    <div className="grid place-items-center w-full p-4  min-h-screen gap-0">
      <ModeToggle align="end" />
      <Link
        to={'/home'}
        className="flex items-center justify-center gap-4 w-full font-medium mb-4"
      >
        <img src="/assets/latoon_favicon.png" className="" />
      </Link>
      <Outlet />
    </div>
  );
};

export default AuthLayout;
