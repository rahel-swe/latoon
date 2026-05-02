import { Button } from '@latoon/ui/components/button';
import { ArrowUpRight } from 'lucide-react';
import { useState } from 'react';
import ServiceDetailsDrawer from './service-details-drawer';

const ServiceDetailsButton = ({ serviceId }: { serviceId: string }) => {
   const [open, setOpen] = useState(false);

   return (
      <>
         <Button
            onClick={() => setOpen(true)}
            variant="default"
            size="icon-lg"
            className="size-12"
         >
            <ArrowUpRight className="size-5" />
         </Button>
         <ServiceDetailsDrawer
            open={open}
            onOpenChange={setOpen}
            serviceId={serviceId}
         />
      </>
   );
};

export default ServiceDetailsButton;
