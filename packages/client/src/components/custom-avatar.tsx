import {
   Avatar,
   AvatarFallback,
   AvatarImage,
} from '@latoon/ui/components/avatar';
import { cn } from '@latoon/ui/lib/utils';
import { useLocaleTextStyle } from '../hooks/locale/use-locale-text-style';

const CustomAvatar = ({
   imageUrl,
   userName,
   className,
}: {
   imageUrl: string;
   userName: string;
   className?: string;
}) => {
   const { localeStyle } = useLocaleTextStyle();

   return (
      <Avatar className={cn(className)}>
         <AvatarImage src={imageUrl} alt={'User avatar'} />
         <AvatarFallback
            dir={localeStyle(userName).dir}
            className={cn('', localeStyle(userName).localeClassName)}
         >
            {userName.charAt(0)}
         </AvatarFallback>
      </Avatar>
   );
};

export default CustomAvatar;
