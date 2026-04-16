import { Button } from '@latoon/ui/components/button';
import { Link } from '../i18n/navigation';
import { IterationCw } from 'lucide-react';
import { useTranslations } from 'next-intl';

const NavigateToFeed = () => {
   const t = useTranslations('Navigation');

   return (
      <Button
         asChild
         variant="outline"
         className=" mx-auto font-normal max-w-52 w-full"
      >
         <Link href="/feed" className="flex items-center justify-center">
            {t('homeLink')}
            <IterationCw className="ltr:scale-x-[-1]" />
         </Link>
      </Button>
   );
};

export default NavigateToFeed;
