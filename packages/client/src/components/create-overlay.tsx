'use client';

import { authClient } from '@/src/lib/auth-client';
import { useMediaQuery } from '@/src/hooks/use-media-query';
import { toast } from '@latoon/ui/components/sonner';

import { useTranslations } from 'next-intl';
import { useState } from 'react';
import AuthRequiredDrawer from './auth-required-drawer';
import CreateTriggerButton, {
   CreateTriggerProps,
} from './create-trigger-button';
import { CreateType } from '../constants/create-items';
import { useActiveTab } from '../hooks/use-active-tab';
import CreateDialog from './create-dialog';
import { CreateDrawer } from './create-drawer';

type CreateOverlayProps = CreateTriggerProps;

const CreateOverlay = ({ showTitle }: CreateOverlayProps) => {
   const [open, setOpen] = useState(false);
   const isMobile = useMediaQuery('(max-width: 640px)');
   const { activeTab, currentRoute } = useActiveTab();
   const t = useTranslations('Common');
   const { data, isPending } = authClient.useSession();

   const handleItemClick = (type: CreateType) => {
      const shouldGoCreate = type === 'post' || type === 'service';

      if (!shouldGoCreate) toast.info(t('toast.comingSoon'));
      else setOpen(false);
   };

   if (isMobile && !activeTab && currentRoute !== 'feed') return null;
   if (isPending) return null;

   if (!data?.user)
      return (
         <AuthRequiredDrawer
            open={open}
            onOpenChange={setOpen}
            trigger={<CreateTriggerButton showTitle={showTitle} />}
         />
      );

   return !isMobile ? (
      <CreateDialog
         open={open}
         onOpenChange={setOpen}
         onItemClick={handleItemClick}
         showTitle={showTitle}
      />
   ) : (
      <CreateDrawer
         open={open}
         onOpenChange={setOpen}
         onItemClick={handleItemClick}
         showTitle={showTitle}
      />
   );
};

export default CreateOverlay;
