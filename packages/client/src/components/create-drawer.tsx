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
import { useTranslations } from 'next-intl';

type CreateDrawerProps = CreateOverlayProps & {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onItemClick: () => void;
};

export function CreateDrawer({
  triggerSlot,
  open,
  onItemClick,
  onOpenChange,
}: CreateDrawerProps) {
  const tCommon = useTranslations('Common');
  return (
    <Drawer open={open} onOpenChange={onOpenChange}>
      <DrawerTrigger asChild>{triggerSlot}</DrawerTrigger>
      <DrawerContent>
        <DrawerHeader>
          <DrawerTitle>Create</DrawerTitle>

          <DrawerDescription>
            Start something new in just a few taps.
          </DrawerDescription>
        </DrawerHeader>

        <ItemGroup className="flex  flex-row justify-around ">
          {CREATE_ITEMS.map(({ icon, title, description, href, color }) => (
            <Link href={href} key={title} onClick={() => onItemClick()}>
              <CreateItem
                icon={icon}
                color={color}
                title={title}
                description={description}
              />
            </Link>
          ))}
        </ItemGroup>
        <DrawerFooter>
          <DrawerClose className="w-min mx-auto" asChild>
            <Button variant={'secondary'} className={'rtl:font-arb'}>
              {tCommon('close')}
            </Button>
          </DrawerClose>
        </DrawerFooter>
      </DrawerContent>
    </Drawer>
  );
}
