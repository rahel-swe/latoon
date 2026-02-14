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
import { CREATE_ITEMS } from '@/src/constants/create-items';
import CreateItem from './create-item';
import { CreateOverlayProps } from './create-overlay';

type CreateDialogProps = CreateOverlayProps & {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onItemClick: (title: string) => void;
};

export const CreateDialog = ({
  triggerSlot,
  open,
  onOpenChange,
  onItemClick,
}: CreateDialogProps) => {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogTrigger asChild>{triggerSlot}</DialogTrigger>
      <DialogContent className="">
        <DialogHeader>
          <DialogTitle>Create</DialogTitle>
          <DialogDescription>
            Start something new in just a few clicks.
          </DialogDescription>
        </DialogHeader>

        <ItemGroup className="p-4 gap-3 grid grid-cols-2">
          {CREATE_ITEMS.map(
            ({ icon, title, description, href, label, color }) => (
              <Link href={href} key={title} onClick={() => onItemClick(title)}>
                <CreateItem
                  icon={icon}
                  title={title}
                  color={color}
                  description={description}
                  label={label}
                />
              </Link>
            ),
          )}
        </ItemGroup>
      </DialogContent>
    </Dialog>
  );
};
export default CreateDialog;
