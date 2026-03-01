'use client';

import { useTranslations } from 'next-intl';
import PageLayout from '@/src/components/page-layout';
import ReloadButton from '@/src/components/reload-button';

const ErrorPage = ({ message }: { message?: string }) => {
  const tErrorPage = useTranslations('App.ErrorPage');

  return (
    <PageLayout title={tErrorPage('title')}>
      <div className="grid max-w-lg gap-4 p-10 text-center">
        <h3 className="text-xl font-semibold mt-2">{tErrorPage('subtitle')}</h3>

        <p className="text-sm text-muted-foreground max-w-xs mt-4">
          {tErrorPage('message')}
        </p>

        {message && (
          <p className="text-sm font-medium text-red-400">{message}</p>
        )}

        <ReloadButton />
      </div>
    </PageLayout>
  );
};

export default ErrorPage;
