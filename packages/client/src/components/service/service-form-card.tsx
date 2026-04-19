import {
   Card,
   CardContent,
   CardDescription,
   CardHeader,
   CardTitle,
} from '@latoon/ui/components/card';
import { cn } from '@latoon/ui/lib/utils';
import { ReactNode } from 'react';

const ServiceFormCard = ({
   className,
   contentClassName,
   title,
   description,
   children,
}: {
   className?: string;
   contentClassName?: string;
   title?: string;
   description?: string;
   children: ReactNode;
}) => {
   return (
      <Card
         className={cn(
            'px-0 ring-0 gap-4 bg-background shadow-none',
            className
         )}
      >
         <CardHeader>
            <CardTitle>{title}</CardTitle>
            <CardDescription>{description}</CardDescription>
         </CardHeader>
         <CardContent
            className={cn('grid gap-4 md:grid-cols-2', contentClassName)}
         >
            {children}
         </CardContent>
      </Card>
   );
};

export default ServiceFormCard;
