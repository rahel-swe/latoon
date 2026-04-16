import {
   Drawer,
   DrawerContent,
   DrawerFooter,
   DrawerHeader,
   DrawerTitle,
   DrawerTrigger,
} from '@latoon/ui/components/drawer';

import { Button } from '@latoon/ui/components/button';
import { Bell } from 'lucide-react';
import { useTranslations } from 'next-intl';
import DrawerCloseButton from './drawer-close-button';
import { useMediaQuery } from '../hooks/use-media-query';

const NotificationsDrawer = () => {
   const tNotifications = useTranslations('App.Header.notifications');
   const isMobile = useMediaQuery('(max-width:40rem)');

   return (
      <Drawer direction={isMobile ? 'bottom' : 'right'}>
         <DrawerTrigger asChild>
            <Button
               variant={'ghost'}
               size="icon-lg"
               className="dark:hover:bg-secondary/0 hover:bg-secondary/0 text-muted-foreground rounded-none"
            >
               <Bell className="size-6" />
            </Button>
         </DrawerTrigger>
         <DrawerContent>
            <DrawerHeader>
               <DrawerTitle>{tNotifications('title')}</DrawerTitle>
            </DrawerHeader>
            <div className="scrollbar-none overflow-y-auto px-4">
               Lorem ipsum dolor sit amet consectetur adipisicing elit.
               Aspernatur perspiciatis voluptatem assumenda praesentium ut
               commodi totam, explicabo voluptates? Quo a quae consequatur
               labore, reprehenderit cumque. Commodi eos unde corrupti
               exercitationem. Lorem ipsum dolor sit amet consectetur
               adipisicing elit. Aspernatur perspiciatis voluptatem assumenda
               praesentium ut commodi totam, explicabo voluptates? Quo a quae
               consequatur labore, reprehenderit cumque. Commodi eos unde
               corrupti exercitationem.Lorem ipsum dolor sit amet consectetur
               adipisicing elit. Aspernatur perspiciatis voluptatem assumenda
               praesentium ut commodi totam, explicabo voluptates? Quo a quae
               consequatur labore, reprehenderit cumque. Commodi eos unde
               corrupti exercitationem.Lorem ipsum dolor sit amet consectetur
               adipisicing elit. Aspernatur perspiciatis voluptatem assumenda
               praesentium ut commodi totam, explicabo voluptates? Quo a quae
               consequatur labore, reprehenderit cumque. Commodi eos unde
               corrupti exercitationem.Lorem ipsum dolor sit amet consectetur
               adipisicing elit. Aspernatur perspiciatis voluptatem assumenda
               praesentium ut commodi totam, explicabo voluptates? Quo a quae
               consequatur labore, reprehenderit cumque. Commodi eos unde
               corrupti exercitationem.Lorem ipsum dolor sit amet consectetur
               adipisicing elit. Aspernatur perspiciatis voluptatem assumenda
               praesentium ut commodi totam, explicabo voluptates? Quo a quae
               consequatur labore, reprehenderit cumque. Commodi eos unde
               corrupti exercitationem.
            </div>
            <DrawerFooter>
               <DrawerCloseButton />
            </DrawerFooter>
         </DrawerContent>
      </Drawer>
   );
};
export default NotificationsDrawer;
