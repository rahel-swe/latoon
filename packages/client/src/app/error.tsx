'use client';

import { Button } from '@latoon/ui/components/button';
import { RotateCw } from 'lucide-react';
import { useTranslations } from 'next-intl';

const ErrorPage = ({ message }: { message?: string }) => {
  const tErrorPage = useTranslations('App.ErrorPage');
  const tCommon = useTranslations('Common');

  return (
    <div className="flex h-dvh items-center justify-center">
      <div className="grid max-w-lg gap-4 p-10 text-center">
        <div>
          <h1 className="mt-4 text-6xl font-semibold">{tErrorPage('title')}</h1>
          <h3 className="text-xl font-semibold mt-2">
            {tErrorPage('subtitle')}
          </h3>
        </div>

        <p className="text-sm text-muted-foreground max-w-xs mt-4">
          {tErrorPage('message')}
        </p>

        {message && (
          <p className="text-sm font-medium text-red-400">{message}</p>
        )}

        <Button
          onClick={() => window.location.reload()}
          variant="outline"
          className="mx-auto font-normal max-w-52 w-full"
        >
          <RotateCw className="size-5" />
          {tCommon('reload')}
        </Button>
      </div>
    </div>
  );
};

export default ErrorPage;
