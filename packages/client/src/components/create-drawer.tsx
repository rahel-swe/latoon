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

import { CREATE_ITEMS, CreateType } from '@/src/constants/create-items';
import { CreateOverlayProps } from './create-overlay';
import CreateItem from './create-item';
import { ItemGroup } from '@latoon/ui/components/item';
import { Button } from '@latoon/ui/components/button';
import { useTranslations } from 'next-intl';

type CreateDrawerProps = CreateOverlayProps & {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onItemClick: (type: CreateType) => void;
};

export function CreateDrawer({
  triggerSlot,
  open,
  onItemClick,
  onOpenChange,
}: CreateDrawerProps) {
  const tCommon = useTranslations('Common');
  const tCreate = useTranslations('Create.CreateItem');

  return (
    <Drawer open={open} onOpenChange={onOpenChange}>
      <DrawerTrigger asChild>{triggerSlot}</DrawerTrigger>
      <DrawerContent>
        <DrawerHeader>
          <DrawerTitle>{tCommon('create')}</DrawerTitle>

          <DrawerDescription>{tCreate('description')}</DrawerDescription>
        </DrawerHeader>

        <ItemGroup className="flex  flex-row justify-around ">
          {CREATE_ITEMS.map(({ icon, href, type }) => (
            <Link href={href} key={type} onClick={() => onItemClick(type)}>
              <CreateItem icon={icon} type={type} />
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
