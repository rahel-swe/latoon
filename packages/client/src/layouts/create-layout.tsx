'use client';

import React from 'react';
import { cn } from '@latoon/ui/lib/utils';
import { CreateType } from '../constants/create-items';
import { Button } from '@latoon/ui/components/button';
import { Link } from '../i18n/navigation';
import { useCreateStore } from '../store/create-store';
import { useTranslations } from 'next-intl';
import LoadCreateError from '../components/load-create-error';

export type CreateMode = 'new' | 'edit';

const CreateLayout = ({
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
  const tCommon = useTranslations('Common');
  const tCreate = useTranslations('Create.titles');
  const { isError } = useCreateStore();
  return (
    <div
      className={cn(
        'w-full max-w-160 [@media(min-width:calc(45.5rem))]:border-x relative mx-auto max-h-dvh h-full sm:max-h-[calc(100vh-4.5)] scroll-auto overflow-hidden',
        className,
      )}
    >
      {isError ? (
        <LoadCreateError />
      ) : (
        <>
          <div className="px-4 flex items-center border-b py-4">
            <Link href={'/feed'}>
              <Button variant={'secondary'} className="cursor-pointer">
                {tCommon('cancel')}
              </Button>
            </Link>
            <h2 className="text-2xl text-center font-bold whitespace-nowrap w-min absolute top-10 left-1/2 -translate-x-1/2 -translate-y-1/2">
              {tCreate(`${type}.${mode}`)}
            </h2>
          </div>
          {children}
        </>
      )}
    </div>
  );
};

export default CreateLayout;
