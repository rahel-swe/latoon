import { useTranslations } from 'next-intl';
import { ModeToggle } from './mode-toggle';

const AppMenuThemeItem = () => {
   const tCommon = useTranslations('Common');

   return (
      <div className="flex items-center justify-between mx-auto ps-1.5 py-1 gap-x-2">
         <span className="text-sm text-muted-foreground">
            {tCommon('theme')}
         </span>
         <ModeToggle
            className="gap-1 w-min rounded-sm justify-end"
            labelClassName="px-0 py-0.5 text-sm border-none hover:bg-transparent"
            showLabel={false}
            iconSize={15}
         />
      </div>
   );
};

export default AppMenuThemeItem;
