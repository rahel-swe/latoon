'use client';

import { Edit3, Landmark, Notebook } from 'lucide-react';
import Link from 'next/link';
import { toast } from '@latoon/ui/components/sonner';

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
import { Button } from '@latoon/ui/components/button';
import { ReactNode } from 'react';

const MENU_ITEMS = [
  {
    href: '/post-composer?mode=new&type=lost',
    icon: Edit3,
    label: 'Post',
    description: 'Share a new lost or found item with the community.',
    badge: 'Recommended',
  },
  {
    href: '#',
    icon: Landmark,
    label: 'Organization',
    description: 'Create an organization profile for your team or group.',
    badge: 'Soon',
  },
  {
    href: '#',
    icon: Notebook,
    label: 'Service',
    description: 'Offer services or help to people around you.',
    badge: 'Soon',
  },
] as const;

export const CreateDrawer = ({ triggerSlot }: { triggerSlot: ReactNode }) => {
  const handleComingSoon = (label: string) => {
    toast.info(`${label} creation is coming soon!`);
  };

  return (
    <Drawer>
      <DrawerTrigger asChild>{triggerSlot}</DrawerTrigger>

      {/* If your DrawerContent supports position/side prop, omit or keep as bottom (default) */}
      <DrawerContent className="mx-auto">
        <DrawerHeader className="pb-2">
          <DrawerTitle>Create something new</DrawerTitle>
          <DrawerDescription>
            Start a quick post now, and prepare organizations and services for
            later.
          </DrawerDescription>
        </DrawerHeader>

        <div className="px-4 pb-4 space-y-3">
          {MENU_ITEMS.map(({ href, icon: Icon, label, description, badge }) => {
            const isSoon = href === '#';

            const ItemWrapper = isSoon ? 'button' : Link;
            const itemProps = isSoon
              ? {
                  type: 'button',
                  onClick: () => handleComingSoon(label),
                }
              : {
                  href,
                };

            return (
              <DrawerClose asChild key={label}>
                <ItemWrapper
                  {...(itemProps as any)}
                  className={[
                    'flex w-full items-start gap-3 rounded-xl border bg-secondary/40 px-3 py-3 text-left transition-colors',
                    'hover:bg-secondary/70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring',
                    isSoon ? 'cursor-not-allowed opacity-80' : '',
                  ]
                    .join(' ')
                    .trim()}
                >
                  <div className="mt-0.5 flex h-8 w-8 items-center justify-center rounded-full bg-primary/10 text-primary">
                    <Icon className="size-4" />
                  </div>

                  <div className="flex flex-1 flex-col">
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-medium">{label}</span>
                      {badge && (
                        <span
                          className={[
                            'rounded-full px-2 py-0.5 text-[0.65rem] font-medium',
                            badge === 'Soon'
                              ? 'bg-muted text-muted-foreground'
                              : 'bg-primary/10 text-primary',
                          ]
                            .join(' ')
                            .trim()}
                        >
                          {badge}
                        </span>
                      )}
                    </div>
                    <p className="mt-0.5 text-xs text-muted-foreground">
                      {description}
                    </p>
                  </div>
                </ItemWrapper>
              </DrawerClose>
            );
          })}
        </div>

        <DrawerFooter>
          <DrawerClose asChild>
            <Button variant={'outline'} className="max-w-25 mx-auto">
              Cancel
            </Button>
          </DrawerClose>
        </DrawerFooter>
      </DrawerContent>
    </Drawer>
  );
};

export default CreateDrawer;
