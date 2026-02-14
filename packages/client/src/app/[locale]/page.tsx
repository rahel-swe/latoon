import AppLogo from '@/src/components/app-logo';
import AuthFooter from '@/src/components/auth-footer';
import OAuthButton from '@/src/components/form/oauth-button';
import LocaleSwitcher from '@/src/components/locale-switcher';
import OAuthProviders from '@/src/components/oauth-providers';
import { Link } from '@/src/i18n/navigation';
import { LocaleParams } from '@/src/types/locale-type';
import { FieldGroup, FieldSeparator } from '@latoon/ui/components/field';
import { Mail } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { setRequestLocale } from 'next-intl/server';
import { use } from 'react';

const WelcomePage = ({ params }: { params: LocaleParams }) => {
  const { locale } = use(params);
  setRequestLocale(locale);

  const tWelcome = useTranslations('WelcomePage');
  const tAuth = useTranslations('Auth');

  return (
    <div className="min-h-dvh welcome-bg grid">
      <div className="bg-linear-to-t md:ltr:bg-linear-to-r  md:rtl:bg-linear-to-l from-background via-background/85 to-background/0 w-full h-full self-end grid place-items-center md:place-items-start py-6 md:ps-8 md:max-w-150">
        <div className="max-w-90 md:rtl:max-w-120 md:ltr:max-w-100 flex flex-col items-start justify-center gap-6 h-full mt-10 md:mt-0">
          <AppLogo
            imageHeight={60}
            imageWidth={60}
            titleClassnName="text-3xl text-white"
          />

          <LocaleSwitcher triggerClassName="fixed top-10 md:top-12 end-10 md:end-12" />

          <div className="mb-8 md:mb-0 flex flex-col gap-5">
            <h1 className="font-bold text-3xl rtl:leading-relaxed">
              {tWelcome('title')}
            </h1>

            <p className="text-sm hidden md:block">{tWelcome('description')}</p>
          </div>

          <OAuthProviders className="mx-auto md:ml-auto   md:m-0" />

          <AuthFooter className="mx-auto md:ml-auto md:m-0" />
        </div>
      </div>
    </div>
  );
};

export default WelcomePage;
