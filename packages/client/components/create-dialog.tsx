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
import { CREATE_ITEMS } from '../types/create-types';
import CreateItem from './create-item';
import { CreateOverlayProps } from './create-overlay';

type CreateDialogProps = CreateOverlayProps & {
  open: boolean;
  onOpenChange: (open: boolean) => void;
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
      <DialogContent className="sm:max-w-md rounded-3xl border bg-background/90 backdrop-blur-xl">
        <DialogHeader>
          <DialogTitle className="text-base font-semibold tracking-tight">
            Create
          </DialogTitle>
          <DialogDescription className="text-xs text-muted-foreground">
            Start something new in just a few clicks.
          </DialogDescription>
        </DialogHeader>

        <ItemGroup className="p-4 pt-1 space-y-2.5 grid">
          {CREATE_ITEMS.map(({ icon, title, description, href, label }) => (
            <Link
              href={'#'}
              key={href}
              onClick={() => onItemClick(label ?? '')}
            >
              <CreateItem
                icon={icon}
                title={title}
                description={description}
                label={label}
              />
            </Link>
          ))}
        </ItemGroup>
      </DialogContent>
    </Dialog>
  );
};
export default CreateDialog;
