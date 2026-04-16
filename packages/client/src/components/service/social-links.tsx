import { XIcon } from '@/src/constants/x-icon';
import { Button } from '@latoon/ui/components/button';
import {
   Tooltip,
   TooltipContent,
   TooltipTrigger,
} from '@latoon/ui/components/tooltip';
import { Facebook, MessageCircle } from 'lucide-react';

const SocialLinks = ({
   social,
}: {
   social?: { facebook?: string; twitter?: string; whatsapp?: string };
}) => {
   if (!social) return null;

   return (
      <div className="flex flex-col gap-2 mt-3">
         <span className="text-xs font-medium text-muted-foreground">
            Connect with us
         </span>
         <div className="flex gap-2">
            {social.facebook && (
               <Tooltip>
                  <TooltipTrigger asChild>
                     <Button
                        variant="secondary"
                        size="icon"
                        className=""
                        asChild
                     >
                        <a
                           href={social.facebook}
                           target="_blank"
                           rel="noopener noreferrer"
                           aria-label="Facebook"
                        >
                           <Facebook className="text-blue-500" />
                        </a>
                     </Button>
                  </TooltipTrigger>
                  <TooltipContent>Facebook</TooltipContent>
               </Tooltip>
            )}
            {social.twitter && (
               <Tooltip>
                  <TooltipTrigger asChild>
                     <Button
                        variant="secondary"
                        size="icon"
                        className=""
                        asChild
                     >
                        <a
                           href={social.twitter}
                           target="_blank"
                           rel="noopener noreferrer"
                           aria-label="Twitter"
                        >
                           <XIcon className="text-sky-500" />
                        </a>
                     </Button>
                  </TooltipTrigger>
                  <TooltipContent>Twitter</TooltipContent>
               </Tooltip>
            )}
            {social.whatsapp && (
               <Tooltip>
                  <TooltipTrigger asChild>
                     <Button
                        variant="secondary"
                        size="icon"
                        className=""
                        asChild
                     >
                        <a
                           href={`https://wa.me/${social.whatsapp}`}
                           target="_blank"
                           rel="noopener noreferrer"
                           aria-label="WhatsApp"
                        >
                           <MessageCircle className="text-green-500" />
                        </a>
                     </Button>
                  </TooltipTrigger>
                  <TooltipContent>WhatsApp</TooltipContent>
               </Tooltip>
            )}
         </div>
      </div>
   );
};

export default SocialLinks;
