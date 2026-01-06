import { ModeToggle } from '@/components/mode-toggle';
import { Button } from '@/components/ui/button';
import { ArrowRightCircle } from 'lucide-react';
import { Link, Outlet } from 'react-router-dom';

const AuthLayout = () => {
  return (
    <div className="grid place-items-center w-full p-4  min-h-screen gap-0">
      <div className="flex items-center justify-between w-full">
        <Link to={'/home'} viewTransition>
          <Button variant={'outline'} className="w-max">
            Skip
            <ArrowRightCircle />
          </Button>
        </Link>
        <ModeToggle align="end" />
      </div>

      <img
        src="/assets/latoon_favicon.png"
        className="flex items-center justify-center gap-4 w-16 font-medium mb-4 "
      />
      <Outlet />
    </div>
  );
};

export default AuthLayout;
