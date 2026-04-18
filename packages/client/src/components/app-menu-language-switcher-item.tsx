import { useTranslations } from 'next-intl';
import LocaleSwitcher from './locale-switcher';

const AppMenuLanguageSwitcherItem = () => {
   const tCommon = useTranslations('Common');

   return (
      <div className="flex items-center justify-between mx-auto ps-1.5 gap-x-2">
         <span className="text-sm text-muted-foreground">
            {tCommon('language')}
         </span>
         <LocaleSwitcher className="py-2 px-1 text-xs rounded-xl border-none dark:bg-transparent bg-transparent hover:dark:bg-transparent" />
      </div>
   );
};

export default AppMenuLanguageSwitcherItem;
