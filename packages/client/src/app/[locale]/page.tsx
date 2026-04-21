import AppLogo from '@/src/components/app-logo';
import AuthFooter from '@/src/components/auth-footer';
import AuthProvidersButtons from '@/src/components/auth-providers-buttons';
import LocaleSwitcher from '@/src/components/locale-switcher';
import { Link } from '@/src/i18n/navigation';
import { Locale, LocaleParams } from '@/src/types/locale-type';
import { Button } from '@latoon/ui/components/button';
import { ChevronRight } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { setRequestLocale } from 'next-intl/server';
import { use } from 'react';

const WelcomePage = ({ params }: { params: LocaleParams }) => {
   const { locale } = use(params);
   setRequestLocale(locale as Locale);

   const tWelcome = useTranslations('WelcomePage');

   return (
      <div className="dark min-h-dvh welcome-bg grid dark:text-white">
         <div className="bg-linear-to-t md:ltr:bg-linear-to-r  md:rtl:bg-linear-to-l from-background md:from-background/85 via-background/85 md:via-background/50 to-background/0 w-full h-full self-end grid place-items-center md:place-items-start py-6 md:py-12 md:ps-26 md:max-w-350">
            <div className="max-w-90 md:rtl:max-w-120 md:ltr:max-w-100 flex flex-col items-start justify-center gap-6 h-full mt-10 md:mt-0">
               <AppLogo
                  imageHeight={50}
                  imageWidth={50}
                  titleClassnName="text-3xl"
               />

               <div className="fixed top-5 md:top-12  inset-e-8  md:inset-e-12 flex flex-col gap-3">
                  <Link href={'/feed'}>
                     <Button size={'lg'} className="dark">
                        {tWelcome('skipForNow')}
                        <ChevronRight className="rtl:rotate-180" />
                     </Button>
                  </Link>
                  <LocaleSwitcher className="dark dark:text-white border-border/30 ms-auto" />
               </div>
               <div className="mb-8 md:mb-0 flex flex-col gap-5 dark:text-white">
                  <h1 className="font-bold text-3xl rtl:leading-relaxed">
                     {tWelcome('title')}
                  </h1>

                  <p className="text-sm hidden md:block">
                     {tWelcome('description')}
                  </p>
               </div>

               <AuthProvidersButtons className="mx-auto md:m-0 dark:text-white" />

               <AuthFooter showSignUp={false} className="mx-auto md:m-0" />
            </div>
         </div>
      </div>
   );
};

export default WelcomePage;
