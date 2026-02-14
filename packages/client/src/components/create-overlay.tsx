'use client';

import { toast } from '@latoon/ui/components/sonner';
import { useMediaQuery } from '@/src/hooks/use-media-query';

import { CreateDrawer } from './create-drawer';
import CreateDialog from './create-dialog';
import { useCallback, useState } from 'react';
import { useTranslations } from 'next-intl';

export type CreateOverlayProps = {
  triggerSlot: React.ReactNode;
};

export const CreateOverlay = ({ triggerSlot }: CreateOverlayProps) => {
  const [open, setOpen] = useState(false);
  const isDesktop = useMediaQuery('(min-width: 768px)');
  const t = useTranslations('Common');

  const handleItemClick = useCallback(() => {
    toast.info(t('toast.comingSoon'));
    setOpen(false);
  }, [t]);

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
