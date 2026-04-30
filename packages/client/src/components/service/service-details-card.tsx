import { Service } from '@contracts/shared/types/service-type';
import ServiceCardThumbnail from './service-card-thumbnail';
import { cn } from '@latoon/ui/lib/utils';
import { Card } from '@latoon/ui/components/card';

const ServiceDetailsCard = ({
   service,
   className,
}: {
   service: Service;
   className?: string;
}) => {
   return (
      <Card
         className={cn(
            'relative px-3 py-2 md:py-3 shadow-none gap-y-4 bg-background ring-0',
            className
         )}
      >
         <ServiceCardThumbnail
            category={service.category}
            name={service.name}
            thumbnail={service.thumbnail}
         />
      </Card>
   );
};

export default ServiceDetailsCard;
