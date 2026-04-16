import {
   useSaveResourceMutation,
   useUnsaveResourceMutation,
} from '@/src/queries/saves-query';
import { useAuthRequiredAction } from '@/src/hooks/use-auth-required-action';
import { Toggle } from '@latoon/ui/components/toggle';
import { cn } from '@latoon/ui/lib/utils';
import { Bookmark } from 'lucide-react';
import { useState } from 'react';
import { toast } from '@latoon/ui/components/sonner';
import { useTranslations } from 'next-intl';
import { ResourceType } from '@contracts/shared/types/resource-type';
import { SaveSummary } from '@/src/services/saves-service';
import { useLocaleNumberFormatter } from '@/src/hooks/locale/use-locale-number-formatter';
import AuthRequiredDrawer from '../auth-required-drawer';

const ResourceSaveButton = ({
   resourceId,
   resourceType,
   savesSummary,
   className,
   iconClassName,
}: {
   resourceId: string;
   resourceType: ResourceType;
   savesSummary: SaveSummary;
   className?: string;
   iconClassName?: string;
}) => {
   const tToast = useTranslations('Common.toast');
   const tEntity = useTranslations('Entities');

   const { formatNumber } = useLocaleNumberFormatter();

   const [optimisticState, setOptimisticState] = useState<{
      isSaved: boolean;
      savesCount: number;
   } | null>(null);

   const savesCount = optimisticState?.savesCount ?? savesSummary?.count;
   const isSaved =
      optimisticState?.isSaved ?? savesSummary?.hasUserSaved ?? false;

   const { mutate: save, isPending: savePending } =
      useSaveResourceMutation(resourceType);
   const { mutate: unsave, isPending: unsavePending } =
      useUnsaveResourceMutation(resourceType);
   const { requireAuth, openAuthDrawer, setOpenAuthDrawer } =
      useAuthRequiredAction();

   const handleSave = () => {
      if (savePending || unsavePending) return;
      if (!requireAuth()) return;

      const prevSaved = isSaved;
      const prevCount = savesCount;
      const nextSaved = !prevSaved;

      setOptimisticState({
         isSaved: nextSaved,
         savesCount: Math.max(0, (prevCount ?? 0) + (nextSaved ? 1 : -1)),
      });

      const mutation = nextSaved ? save : unsave;

      mutation(resourceId, {
         onSuccess: () => {
            setOptimisticState(null);
            // eslint-disable-next-line @typescript-eslint/no-unused-expressions
            nextSaved
               ? toast.success(
                    tToast('entitySaved', { entity: tEntity(resourceType) })
                 )
               : toast.success(
                    tToast('entityUnsaved', { entity: tEntity(resourceType) })
                 );
         },
         onError: () => {
            setOptimisticState({
               isSaved: prevSaved,
               savesCount: prevCount ?? 0,
            });

            toast.error(tToast('error'));
         },
      });
   };

   return (
      <div className="flex items-center">
         <Toggle
            pressed={isSaved}
            onPressedChange={handleSave}
            aria-label={isSaved ? 'Unsave resource' : 'Save resource'}
            className={cn(
               'group cursor-pointer data-[state=on]:bg-transparent hover:bg-transparent hover:text-foreground min-w-6 px-0',
               className
            )}
         >
            <Bookmark
               className={cn(
                  'size-5 transition-transform ease-in-out group-active:scale-140',
                  iconClassName
               )}
               fill={isSaved ? 'currentColor' : 'none'}
            />
         </Toggle>
         {savesCount ? (
            <span className="text-xs">{formatNumber(savesCount)}</span>
         ) : null}
         <AuthRequiredDrawer
            open={openAuthDrawer}
            onOpenChange={setOpenAuthDrawer}
         />
      </div>
   );
};

export default ResourceSaveButton;
