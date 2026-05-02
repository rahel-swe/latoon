import { Globe, Link as LinkIcon } from 'lucide-react';
import { Platform } from './detect-platform';

export const iconMap: Record<Platform, React.ElementType> = {
   facebook: LinkIcon,
   instagram: LinkIcon,
   linkedin: LinkIcon,
   twitter: LinkIcon,
   unknown: Globe,
};
