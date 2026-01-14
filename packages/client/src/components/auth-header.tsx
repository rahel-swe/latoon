import { Link } from 'react-router-dom';
import { Button } from './ui/button';
import { ArrowRightCircle } from 'lucide-react';
import { ModeToggle } from './mode-toggle';

const AuthHeader = () => {
  return (
    <div className="grid place-items-center gap-4 w-full">
      <div className="flex items-center justify-between w-full">
        <Link to={'/home'} viewTransition>
          <Button variant={'outline'} className="w-max md:ml-10">
            Skip
            <ArrowRightCircle />
          </Button>
        </Link>
        <ModeToggle className="scale-90" />
      </div>

      <img src="/assets/latoon_favicon.png" className="w-16" />
    </div>
  );
};

export default AuthHeader;
