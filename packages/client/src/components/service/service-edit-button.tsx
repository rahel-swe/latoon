import { Link } from '@/src/i18n/navigation';
import { Button } from '@latoon/ui/components/button';
import { Pencil } from 'lucide-react';
import React from 'react';

const ServiceEditButton = ({ serviceId }: { serviceId: string }) => {
   return (
      <Link href={`/create/service/${serviceId}`}>
         <Button variant="outline" size="icon-lg" className="size-10">
            <Pencil className="size-5" />
         </Button>
      </Link>
   );
};

export default ServiceEditButton;
