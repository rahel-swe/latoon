import { SERVICE_CATEGORY_BY_KEY } from '@/src/constants/service-categories-options';
import { ServiceCategoryType } from '@contracts/shared/types/service-type';
import { Badge } from '@latoon/ui/components/badge';
import { cn } from '@latoon/ui/lib/utils';
import { useTranslations } from 'next-intl';

const ServiceCategoryBadge = ({
   category,
   className,
}: {
   category: ServiceCategoryType;
   className?: string;
}) => {
   const tCategories = useTranslations('Create.ServiceForm.categories');
   const { icon: Icon, color } = SERVICE_CATEGORY_BY_KEY[category];

   return (
      <Badge
         className={cn(
            'h-min bg-input/70 text-muted-foreground py-1',
            className
         )}
         variant="ghost"
      >
         {tCategories(category)}
         {Icon && <Icon className={color} />}
      </Badge>
   );
};

export default ServiceCategoryBadge;
