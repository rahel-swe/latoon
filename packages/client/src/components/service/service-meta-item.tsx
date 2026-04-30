'use client';

import LocaleAwareTextContent from '../locale-aware-text-content';
import { LucideIcon } from 'lucide-react';

type ServiceMetaItemProps = {
   icon: LucideIcon;
   text?: string;
};

const ServiceMetaItem = ({ icon: Icon, text }: ServiceMetaItemProps) => {
   if (!text) return null;

   return (
      <div className="flex items-center gap-1 text-xs">
         <span className="size-4.5 flex items-center justify-center">
            <Icon className="size-4.5" />
         </span>

         <LocaleAwareTextContent
            text={text}
            shouldExpandable={false}
            className="line-clamp-1 text-muted-foreground"
         />
      </div>
   );
};

export default ServiceMetaItem;
