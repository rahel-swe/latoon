import AppLogo from '@/src/components/app-logo';
import OAuthButton from '@/src/components/form/oauth-button';
import LanguageSwitcher from '@/src/components/language-switcher';
import {
  FieldDescription,
  FieldGroup,
  FieldSeparator,
} from '@latoon/ui/components/field';
import { Chrome, Facebook, Mail } from 'lucide-react';
import { useTranslations } from 'next-intl';
import Link from 'next/link';
import { LocaleParams } from './layout';
import { setRequestLocale } from 'next-intl/server';
import { use } from 'react';

const WelcomePage = ({ params }: { params: LocaleParams }) => {
  const { locale } = use(params);
  const t = useTranslations('WelcomePage');
  const providerT = useTranslations('WelcomePage.providers');

  setRequestLocale(locale);

  return (
    <div className="min-h-dvh welcome-bg grid">
      <div className="bg-linear-to-t md:ltr:bg-linear-to-r md:rtl:bg-linear-to-l from-background via-background/85 to-background/0 w-full h-full self-end  grid place-items-center md:place-items-start py-6 md:ps-8 md:max-w-130">
        <div className="max-w-90 md:rtl:max-w-120 md:ltr:max-w-100 flex flex-col items-start justify-center gap-6 h-full mt-10 md:mt-0">
          <AppLogo
            imageHeight={60}
            imageWidth={60}
            titleClassnName="text-3xl text-white"
          />
          <LanguageSwitcher triggerClassName="fixed top-10 end-8" />

          <div className="mb-6 md:mb-0">
            <h1 className="font-bold text-3xl rtl:leading-relaxed">
              {t('title')}
            </h1>

            <p className="text-sm hidden md:block mt-3">{t('description')}</p>
          </div>

          <FieldGroup className="mx-auto md:ml-auto gap-4 max-w-90 md:m-0">
            <OAuthButton provider={providerT('facebook')} Icon={Facebook} />

            <OAuthButton provider={providerT('google')} Icon={Chrome} />

            <FieldSeparator>{t('or')}</FieldSeparator>

            <Link href="/sign-up" className="w-full">
              <OAuthButton
                variant="outline"
                Icon={Mail}
                provider={providerT('email')}
                className="w-full backdrop-blur-sm"
              />
            </Link>

            {/* Legal section using rich translation */}
            <FieldDescription className="text-center">
              {t.rich('legal.full', {
                terms: (chunks) => (
                  <Link href="#" className="underline">
                    {chunks}
                  </Link>
                ),
                privacy: (chunks) => (
                  <Link href="#" className="underline">
                    {chunks}
                  </Link>
                ),
              })}
            </FieldDescription>

            <FieldDescription className="text-center">
              {t.rich('auth.signInPrompt', {
                signIn: (chunks) => (
                  <Link href="/sign-in" className="underline">
                    {chunks}
                  </Link>
                ),
              })}
            </FieldDescription>
          </FieldGroup>
        </div>
      </div>
    </div>
  );
};

export default WelcomePage;
