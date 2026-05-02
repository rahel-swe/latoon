import { Button } from '@latoon/ui/components/button';
import { Globe, Mail, Phone } from 'lucide-react';

type Props = {
   email?: string;
   phone?: string;
   website?: string;
};

const formatWebsite = (url: string) => {
   if (!url.startsWith('http://') && !url.startsWith('https://')) {
      return `https://${url}`;
   }
   return url;
};

const Item = ({
   href,
   icon: Icon,
   label,
}: {
   href: string;
   // eslint-disable-next-line @typescript-eslint/no-explicit-any
   icon: any;
   label: string;
}) => (
   <Button variant={'outline'} size="sm" asChild className="py-4">
      <a
         href={href}
         target={href.startsWith('http') ? '_blank' : undefined}
         rel="noreferrer"
      >
         <Icon size={16} className="text-gray-500" />
         <span>{label}</span>
      </a>
   </Button>
);

const ServiceContactInfo = ({ email, phone, website }: Props) => {
   if (!email && !phone && !website) return null;

   return (
      <div className="flex flex-wrap gap-2">
         {email && <Item href={`mailto:${email}`} icon={Mail} label={email} />}

         {phone && <Item href={`tel:${phone}`} icon={Phone} label={phone} />}

         {website && (
            <Item href={formatWebsite(website)} icon={Globe} label={website} />
         )}
      </div>
   );
};

export default ServiceContactInfo;
