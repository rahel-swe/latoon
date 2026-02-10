import Link from 'next/link';
import {
  Drawer,
  DrawerContent,
  DrawerDescription,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from '@latoon/ui/components/drawer';

import { CREATE_ITEMS } from '../types/create-types';
import { CreateOverlayProps } from './create-overlay';
import CreateItem from './create-item';
import { ItemGroup } from '@latoon/ui/components/item';

type CreateDrawerProps = CreateOverlayProps & {
  open: boolean;
  onOpenChange: (open: boolean) => void;
};

export function CreateDrawer({
  triggerSlot,
  open,
  onItemClick,
  onOpenChange,
}: CreateDrawerProps) {
  return (
    <Drawer open={open} onOpenChange={onOpenChange}>
      <DrawerTrigger asChild>{triggerSlot}</DrawerTrigger>
      <DrawerContent>
        <DrawerHeader>
          <DrawerTitle>Create</DrawerTitle>

          <DrawerDescription className="">
            Start something new in just a few taps.
          </DrawerDescription>
        </DrawerHeader>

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
      </DrawerContent>
    </Drawer>
  );
}
