import { toast } from '@latoon/ui/components/sonner';
import { useMediaQuery } from '@/hooks/use-media-query';

import { CreateDrawer } from './create-drawer';
import CreateDialog from './create-dialog';
import { useCallback, useState } from 'react';

export type CreateOverlayProps = {
  triggerSlot: React.ReactNode;
  onItemClick: (label: string) => void;
};

export const CreateOverlay = ({ triggerSlot }: CreateOverlayProps) => {
  const [open, setOpen] = useState(false);
  const isDesktop = useMediaQuery('(min-width: 768px)');

  const handleItemClick = useCallback((label: string) => {
    toast.info(`${label} flow is coming soon!`);
    setOpen(false);
  }, []);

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
