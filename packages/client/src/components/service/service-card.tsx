import { SERVICE_CATEGORY_BY_KEY } from '@/src/constants/service-categories-options';
import type { Service } from '@contracts/shared/types/service-type';
import { Badge } from '@latoon/ui/components/badge';
import { Button } from '@latoon/ui/components/button';
import { Card, CardContent, CardDescription } from '@latoon/ui/components/card';
import { cn } from '@latoon/ui/lib/utils';
import { ChevronRight, Heart, MapPin } from 'lucide-react';
import { useTranslations } from 'next-intl';
import Image from 'next/image';

const ServiceCard = ({ service }: { service: Service }) => {
   const { name, category, address, thumbnail, description } = service;

   const categoryMeta = SERVICE_CATEGORY_BY_KEY[category];

   const tCategories = useTranslations('Create.ServiceForm.categories');

   const Icon = categoryMeta?.icon;

   return (
      <Card className="relative overflow-hidden group h-100 border-0 shadow-none p-0">
         {thumbnail?.url ? (
            <>
               <Image
                  src={thumbnail.url}
                  width={1200}
                  height={800}
                  alt={name}
                  className="absolute inset-0 w-full h-full object-cover"
               />
            </>
         ) : (
            <div className="absolute inset-0 flex items-center justify-center bg-card">
               {Icon && (
                  <Icon className={`size-12 mb-32 ${categoryMeta?.color}`} />
               )}
            </div>
         )}

         {/* Gradient overlay */}
         <div className="absolute inset-0 top-0 bg-linear-to-t from-secondary/95 via-secondary/85 to-transparent" />

         {/* Content */}
         <CardContent className="relative z-10 flex flex-col justify-between h-full p-4">
            {/* Top */}
            <Button
               className="absolute inset-e-2 p-2"
               variant="outline"
               size="icon-lg"
            >
               <Heart className={` ${categoryMeta?.color}`} />
            </Button>

            {/* Bottom */}
            <div className="space-y-2 mt-auto">
               <div className="flex flex-col justify-between gap-y-3">
                  <h1 className="text-2xl">{name}</h1>

                  <CardDescription className="line-clamp-2">
                     {description}
                  </CardDescription>
                  {address && (
                     <div className="flex items-center gap-1 text-xs text-muted-foreground">
                        <MapPin className="size-4" />
                        <span className="line-clamp-1">{address}</span>
                     </div>
                  )}
                  <Badge
                     className={cn(
                        'h-min bg-input/70 text-muted-foreground py-1 mt-0.5'
                     )}
                     variant={'ghost'}
                  >
                     {tCategories(category)}
                     <Icon className={`${categoryMeta?.color}`} />
                  </Badge>
               </div>

               <Button
                  variant="outline"
                  className="mt-2 py-6 min-w-34 rounded-full"
               >
                  See more
                  <ChevronRight className="" />
               </Button>
            </div>
         </CardContent>
      </Card>
   );
};

export default ServiceCard;
