import { Button } from '@/components/ui/button';
import { IterationCw } from 'lucide-react';
import { Link } from 'react-router-dom';

const NotFoundPage = () => {
  return (
    <div className="flex h-dvh items-center justify-center">
      <div className="grid max-w-lg gap-4 p-10 text-center">
        <div>
          <h1 className="text-6xl font-semibold">404</h1>

          <h3 className="text-xl font-semibold mt-2">PAGE NOT FOUND</h3>
        </div>

        <p className="text-sm text-muted-foreground max-w-xs mt-4">
          But if you don't change your direction, and if you keep looking, you
          may end up where you are heading.
        </p>

        <Button
          asChild
          variant="outline"
          className=" mx-auto font-normal max-w-52 w-full"
        >
          <Link
            to="/feed"
            className="flex items-center justify-center"
            viewTransition
          >
            <IterationCw />
            Take me home
          </Link>
        </Button>
      </div>
    </div>
  );
};

export default NotFoundPage;
