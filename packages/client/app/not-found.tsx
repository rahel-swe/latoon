'use client'

import { Button } from '@latoon/ui/components/button';
import { IterationCw } from 'lucide-react';
import Link from 'next/link';

const NotFoundPage = () => {
  return (
    <div className="flex h-dvh items-center justify-center">
      <div className="grid max-w-lg gap-4 p-10 text-center">
        <div>
          <h1 className="text-6xl font-semibold">404</h1>

          <h3 className="text-xl font-semibold mt-2">PAGE NOT FOUND</h3>
        </div>

        <p className="text-sm text-muted-foreground max-w-xs mt-4">
          But if you don&apos;t change your direction, and if you keep looking,
          you may end up where you are heading.
        </p>

        <Button
          asChild
          variant="outline"
          className=" mx-auto font-normal max-w-52 w-full"
        >
          <Link href="/feed" className="flex items-center justify-center">
            <IterationCw />
            Take me home
          </Link>
        </Button>
      </div>
    </div>
  );
};

export default NotFoundPage;
