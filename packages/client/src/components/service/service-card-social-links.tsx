import { detectPlatform } from '@/src/lib/detect-platform';
import { iconMap } from '@/src/lib/icon-map';
import { Button } from '@latoon/ui/components/button';

type SocialLinks = {
   first?: string;
   second?: string;
   third?: string;
   fourth?: string;
};

const ServiceCardSocialLinks = ({ social }: { social?: SocialLinks }) => {
   if (!social) return null;

   const links = Object.values(social).filter((href): href is string =>
      Boolean(href)
   );

   if (links.length === 0) return null;

   return (
      <div className="flex flex-wrap gap-2">
         {links.map((href, index) => {
            const platform = detectPlatform(href);
            const Icon = iconMap[platform];

            return (
               <Button key={index} asChild variant="outline">
                  <a href={href} target="_blank" rel="noreferrer" title={href}>
                     <Icon className="h-4 w-4" />
                     <span className="">{platform}</span>
                  </a>
               </Button>
            );
         })}
      </div>
   );
};

export default ServiceCardSocialLinks;
