import { Service } from '@contracts/shared/types/service-type';
import { Card, CardContent } from '@latoon/ui/components/card';
import { cn } from '@latoon/ui/lib/utils';
import { Globe2, MapPin, Timer } from 'lucide-react';
import LocaleAwareTextContent from '../locale-aware-text-content';
import ServiceCardAuthorActions from './service-card-author-actions';
import ServiceCardReactions from './service-card-reactions';
import ServiceCardThumbnail from './service-card-thumbnail';
import ServiceCategoryBadge from './service-category-badge';
import ServiceMetaItem from './service-meta-item';
import ServiceContactInfo from './service-contact-info';
import ServiceCardSocialLinks from './service-card-social-links';
const ServiceDetailsCard = ({
   service,
   className,
}: {
   service: Service;
   className?: string;
}) => {
   const {
      address,
      _id,
      author,
      category,
      contact: { email, phone, website },
      name,
      description,
      verificationStatus,
      availability,
      thumbnail,
      location,
      coverageArea,
      social,
   } = service;

   return (
      <Card className={cn('shadow-none ring-0', className)}>
         <CardContent className="flex flex-col gap-4">
            <div className="flex flex-col justify-between gap-y-2">
               <LocaleAwareTextContent
                  text={name}
                  shouldExpandable={false}
                  className="text-2xl line-clamp-1"
               />

               <LocaleAwareTextContent
                  text={description}
                  shouldExpandable={false}
                  className="line-clamp-2"
               />

               {address && <ServiceMetaItem icon={MapPin} text={address} />}

               {availability && (
                  <ServiceMetaItem icon={Timer} text={availability} />
               )}

               {coverageArea && (
                  <ServiceMetaItem icon={Globe2} text={coverageArea} />
               )}
            </div>
            <ServiceContactInfo email={email} phone={phone} website={website} />
            <ServiceCardSocialLinks social={social} />

            <ServiceCategoryBadge category={category} />

            <div className="flex items-center  justify-between">
               <ServiceCardReactions serviceId={_id} />
               <ServiceCardAuthorActions
                  authorId={author._id}
                  serviceId={_id}
               />
            </div>

            <ServiceCardThumbnail
               category={category}
               name={name}
               thumbnail={thumbnail}
            />
         </CardContent>
      </Card>
   );
};

export default ServiceDetailsCard;
