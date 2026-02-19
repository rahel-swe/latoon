import React from 'react';
import { cn } from '@latoon/ui/lib/utils';
import { CreateType } from '../constants/create-items';
import { Button } from '@latoon/ui/components/button';
import { Link } from '../i18n/navigation';
import { getTranslations } from 'next-intl/server';

const createHeaderTitles = {
  post: 'New Post',
  verify: 'Verify Item',
  directory: 'New Directory',
  help: 'Offer/Request Help',
} as const;

const CreateLayout = async ({
  children,
  type,
  className,
}: {
  children: React.ReactNode;
  type: CreateType;
  className?: string;
}) => {
  const t = await getTranslations('Common');
  return (
    <div
      className={cn(
        'w-full max-w-160 [@media(min-width:calc(45.5rem))]:border-x h-full pb-6 relative mx-auto p-2',
        className,
      )}
    >
      <div className="px-2 pt-2">
        <Link href={'/feed'}>
          <Button variant={'secondary'}>{t('cancel')}</Button>
        </Link>
        <h2 className="text-2xl font-bold mt-3">{createHeaderTitles[type]}</h2>
      </div>
      {children}
    </div>
  );
};

export default CreateLayout;
