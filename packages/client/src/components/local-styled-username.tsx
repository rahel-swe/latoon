import { cn } from '@latoon/ui/lib/utils';
import { useLocaleTextStyle } from '../hooks/locale/use-locale-text-style';

const LocaleStyledUserName = ({
   userName,
   className,
}: {
   userName: string;
   className?: string;
}) => {
   const { localeStyle } = useLocaleTextStyle();
   return (
      <span
         className={cn(
            localeStyle(userName).localeClassName,
            'font-medium',
            className
         )}
         dir={localeStyle(userName).dir}
      >
         {userName}
      </span>
   );
};

export default LocaleStyledUserName;
