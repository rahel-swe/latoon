import React from 'react';
import { cn } from '@latoon/ui/lib/utils';
import { CreateType } from '../constants/create-items';
import { Button } from '@latoon/ui/components/button';
import { Link } from '../i18n/navigation';
import { getTranslations } from 'next-intl/server';

export type CreateMode = 'new' | 'edit';

const createHeaderTitles = {
  post: {
    new: 'New Post',
    edit: 'Edit Post',
  },
  verify: {
    new: 'Verify Item',
    edit: 'Edit Item',
  },
  directory: {
    new: 'New Directory',
    edit: 'Edit Directory',
  },
  help: {
    new: 'Offer/Request Help',
    edit: 'Edit Help Request',
  },
} as const;

const CreateLayout = async ({
  children,
  type,
  mode,
  className,
}: {
  children: React.ReactNode;
  type: CreateType;
  mode: CreateMode;
  className?: string;
}) => {
  const tCommon = await getTranslations('Common');
  const tCreate = await getTranslations('Create.titles');
  return (
    <div
      className={cn(
        'w-full max-w-142 [@media(min-width:calc(45.5rem))]:max-w-156  [@media(min-width:calc(45.5rem))]:border-x h-full pb-6 relative mx-auto p-2',
        className,
      )}
    >
      <div className="px-2 pt-2">
        <Link href={'/feed'}>
          <Button variant={'secondary'}>{tCommon('cancel')}</Button>
        </Link>
        <h2 className="text-2xl font-bold whitespace-nowrap w-min mx-auto">
          {tCreate(`${type}.${mode}`)}
        </h2>
      </div>
      {children}
    </div>
  );
};

export default CreateLayout;
