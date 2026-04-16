import { Button } from '@latoon/ui/components/button';
import { LogIn } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { Link } from '../i18n/navigation';

const NavigateToProviders = ({ isDisabled }: { isDisabled: boolean }) => {
   const tAuth = useTranslations('Auth.providers');
   return (
      <div className="flex flex-col justify-center mx-auto space-y-2">
         <Link href={'/providers'} className="max-w-18 w-full mx-auto">
            <Button
               variant={'outline'}
               type="button"
               size={'lg'}
               className="rounded-full w-full cursor-pointer "
               disabled={isDisabled}
            >
               <LogIn className="rtl:rotate-180" />
            </Button>
         </Link>
         <span className="text-sm">
            {tAuth('continueWith', {
               provider: tAuth('provider'),
            })}
         </span>
      </div>
   );
};

export default NavigateToProviders;
