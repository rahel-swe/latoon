import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@latoon/ui/components/dialog';
import Link from 'next/link';

import { ItemGroup } from '@latoon/ui/components/item';
import { CREATE_ITEMS, CreateType } from '@/src/constants/create-items';
import CreateItem from './create-item';
import { CreateOverlayProps } from './create-overlay';
import { useTranslations } from 'next-intl';

type CreateDialogProps = CreateOverlayProps & {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onItemClick: (type: CreateType) => void;
};

const CreateDialog = ({
  triggerSlot,
  open,
  onOpenChange,
  onItemClick,
}: CreateDialogProps) => {
  const tCommon = useTranslations('Common');
  const tCreate = useTranslations('Create.CreateItem');

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogTrigger asChild>{triggerSlot}</DialogTrigger>
      <DialogContent className="">
        <DialogHeader>
          <DialogTitle>{tCommon('create')}</DialogTitle>
          <DialogDescription>{tCreate('description')}</DialogDescription>
        </DialogHeader>

        <ItemGroup className="px-4 gap-3 grid grid-cols-2 grid-rows-2">
          {CREATE_ITEMS.map(({ icon, href, type }) => (
            <Link href={href} key={type} onClick={() => onItemClick(type)}>
              <CreateItem icon={icon} type={type} />
            </Link>
          ))}
        </ItemGroup>
      </DialogContent>
    </Dialog>
  );
};
export default CreateDialog;
