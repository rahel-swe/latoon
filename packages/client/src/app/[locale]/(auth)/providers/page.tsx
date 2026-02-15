import AuthFooter from '@/src/components/auth-footer';
import AuthHeader from '@/src/components/auth-header';
import OAuthProviders from '@/src/components/oauth-providers';
import { Field } from '@latoon/ui/components/field';
import { useTranslations } from 'next-intl';
import React from 'react';

const ProvidersPage = () => {
  const t = useTranslations('Auth');
  return (
    <div className="flex flex-col items-center justify-between w-full">
      <AuthHeader />
      <div className="mx-auto pb-6 max-w-85 w-full gap-6">
        <Field className="text-center mt-20 mb-12">
          <h1 className="text-4xl font-semibold">{t('providers.title')}</h1>
        </Field>
        <OAuthProviders className="gap-7" />
        <AuthFooter showSingIn={false} className="mt-8" />
      </div>
    </div>
  );
};

export default ProvidersPage;
