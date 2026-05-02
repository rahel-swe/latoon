import {
   Drawer,
   DrawerContent,
   DrawerFooter,
} from '@latoon/ui/components/drawer';

import { useMediaQuery } from '@/src/hooks/use-media-query';
import { useServiceByIdQuery } from '@/src/queries/services-query';
import DrawerCloseButton from '../drawer-close-button';
import ServiceDetailsCard from './service-details-card';

interface ServiceDetailsDrawerProps {
   open: boolean;
   onOpenChange: (open: boolean) => void;
   serviceId: string;
}

const ServiceDetailsDrawer = ({
   open,
   onOpenChange,
   serviceId,
}: ServiceDetailsDrawerProps) => {
   const isMobile = useMediaQuery('(max-width:40rem)');
   const { isPending, data, error } = useServiceByIdQuery(serviceId);

   if (isPending) return <p>Pending...</p>;

   if (error) return null;

   return (
      <Drawer
         direction={isMobile ? 'bottom' : 'right'}
         open={open}
         onOpenChange={onOpenChange}
      >
         <DrawerContent>
            <div className="scrollbar-none overflow-y-auto px-4">
               <ServiceDetailsCard service={data.data} />
            </div>
            <DrawerFooter>
               <DrawerCloseButton />
            </DrawerFooter>
         </DrawerContent>
      </Drawer>
   );
};
export default ServiceDetailsDrawer;
