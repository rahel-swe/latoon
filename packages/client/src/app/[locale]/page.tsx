import AppLogo from '@/src/components/app-logo';
import AuthFooter from '@/src/components/auth-footer';
import LocaleSwitcher from '@/src/components/locale-switcher';
import OAuthProviders from '@/src/components/oauth-providers';
import { Locale, LocaleParams } from '@/src/types/locale-type';
import { useTranslations } from 'next-intl';
import { setRequestLocale } from 'next-intl/server';
import { use } from 'react';

const WelcomePage = ({ params }: { params: LocaleParams }) => {
  const { locale } = use(params);
  setRequestLocale(locale as Locale);

  const tWelcome = useTranslations('WelcomePage');

  return (
    <div className="min-h-dvh welcome-bg grid">
      <div className="bg-linear-to-t md:ltr:bg-linear-to-r  md:rtl:bg-linear-to-l from-background via-background/85 to-background/0 w-full h-full self-end grid place-items-center md:place-items-start py-6 md:ps-8 md:max-w-150">
        <div className="max-w-90 md:rtl:max-w-120 md:ltr:max-w-100 flex flex-col items-start justify-center gap-6 h-full mt-10 md:mt-0">
          <AppLogo
            imageHeight={60}
            imageWidth={60}
            titleClassnName="text-3xl text-white"
          />

          <LocaleSwitcher className="fixed top-10 md:top-12 inset-e-10 md:inset-e-12 text-white border-border/30" />

          <div className="mb-8 md:mb-0 flex flex-col gap-5">
            <h1 className="font-bold text-3xl rtl:leading-relaxed">
              {tWelcome('title')}
            </h1>

            <p className="text-sm hidden md:block">{tWelcome('description')}</p>
          </div>

          <OAuthProviders className="mx-auto md:m-0 max-w-90" />

          <AuthFooter showSignUp={false} className="mx-auto md:m-0" />
        </div>
      </div>
    </div>
  );
};

export default WelcomePage;
