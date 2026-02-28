'use client';

import { useMediaQuery } from '@/src/hooks/use-media-query';
import { toast } from '@latoon/ui/components/sonner';

import { useTranslations } from 'next-intl';
import { useState } from 'react';
import { CreateType } from '../constants/create-items';
import { useActiveTab } from '../hooks/use-active-tab';
import CreateDialog from './create-dialog';
import { CreateDrawer } from './create-drawer';

export type CreateOverlayProps = {
  triggerSlot: React.ReactNode;
};

const CreateOverlay = ({ triggerSlot }: CreateOverlayProps) => {
  const [open, setOpen] = useState(false);
  const isDesktop = useMediaQuery('(min-width: 40rem)');
  const { activeTab } = useActiveTab();
  const t = useTranslations('Common');

  const handleItemClick = (type: CreateType) => {
    if (type !== 'post') toast.info(t('toast.comingSoon'));

    setOpen(false);
  };

  if (!activeTab && !isDesktop) return null;

  return isDesktop ? (
    <CreateDialog
      open={open}
      triggerSlot={triggerSlot}
      onOpenChange={setOpen}
      onItemClick={handleItemClick}
    />
  ) : (
    <CreateDrawer
      triggerSlot={triggerSlot}
      open={open}
      onOpenChange={setOpen}
      onItemClick={handleItemClick}
    />
  );
};

export default CreateOverlay;
