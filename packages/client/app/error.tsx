'use client';

import { Button } from '@latoon/ui/components/button';
import { RotateCw } from 'lucide-react';

const ErrorPage = ({ message }: { message?: string }) => {
  return (
    <div className="flex h-dvh items-center justify-center">
      <div className="grid max-w-lg gap-4 p-10 text-center">
        <div>
          <h1 className="mt-4 text-6xl font-semibold">500</h1>

          <h3 className="text-xl font-semibold mt-2">
            {' '}
            Double-check your <br />
            connection
          </h3>
        </div>

        <p className="text-sm text-muted-foreground max-w-xs mt-4">
          It looks like your connection is limited. Check your network and try
          again.
        </p>

        {message && (
          <p className="text-sm font-medium text-red-400">{message}</p>
        )}

        <Button
          onClick={() => window.location.reload()}
          variant="outline"
          className="mx-auto font-normal  max-w-52 w-full"
        >
          <RotateCw className="size-5" />
          Reload
        </Button>
      </div>
    </div>
  );
};

export default ErrorPage;
