import Link from 'next/link';
import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from '@latoon/ui/components/drawer';

import { CREATE_ITEMS } from '@/src/constants/create-items';
import { CreateOverlayProps } from './create-overlay';
import CreateItem from './create-item';
import { ItemGroup } from '@latoon/ui/components/item';
import { Button } from '@latoon/ui/components/button';

type CreateDrawerProps = CreateOverlayProps & {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onItemClick: (title: string) => void;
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

        <ItemGroup className="p-4 gap-3 grid grid-cols-2">
          {CREATE_ITEMS.map(
            ({ icon, title, description, href, label, color }) => (
              <Link href={href} key={title} onClick={() => onItemClick(title)}>
                <CreateItem
                  icon={icon}
                  color={color}
                  title={title}
                  description={description}
                  label={label}
                />
              </Link>
            ),
          )}
        </ItemGroup>
        <DrawerFooter>
          <DrawerClose className="w-min mx-auto" asChild>
            <Button variant={'secondary'}>Close</Button>
          </DrawerClose>
        </DrawerFooter>
      </DrawerContent>
    </Drawer>
  );
}
