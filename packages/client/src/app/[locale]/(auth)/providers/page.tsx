import AuthFooter from '@/src/components/auth-footer';
import AuthHeader from '@/src/components/auth-header';
import OAuthProviders from '@/src/components/oauth-providers';
import { Field } from '@latoon/ui/components/field';
import React from 'react';

const ProvidersPage = () => {
  return (
    <div className="flex flex-col items-center justify-between w-full">
      <AuthHeader className="absolute top-6 px-6" />
      <div className="mx-auto pb-6 max-w-85 gap-6">
        <Field className="text-center mt-20 mb-10">
          <h1 className="text-4xl font-semibold">Choose How to Sign In!</h1>
        </Field>
        <OAuthProviders className="gap-7" />
        <AuthFooter isSignIn={false} className="mt-8" />
      </div>
    </div>
  );
};

export default ProvidersPage;
