import { Button } from '@latoon/ui/components/button';
import { useTranslations } from 'next-intl';
import { Link } from '../i18n/navigation';

const AppHeaderAuthButtons = () => {
   const t = useTranslations('Auth');

   return (
      <div className="flex items-center gap-2 sm:ms-auto sm:me-22">
         <Link href="/sign-in">
            <Button size={'lg'} variant="outline" className="px-5">
               {t('signIn.submit')}
            </Button>
         </Link>
         <Link href="/sign-up">
            <Button size={'lg'} className="px-4">
               {t('signUp.submit')}
            </Button>
         </Link>
      </div>
   );
};

export default AppHeaderAuthButtons;
