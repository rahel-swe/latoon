'use client';

import {
  Field,
  FieldDescription,
  FieldGroup,
  FieldSeparator,
  FieldSet,
} from '@latoon/ui/components/field';
import { authClient } from '@/src/lib/auth-client';
import { useAuthFormStore } from '@/src/store/auth-form-store';
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { signInFormSchema } from '@contracts/shared/schemas/auth-schemas';
import type { signInFormType } from '@contracts/shared/types/auth-types';
import InputField from './input-field';
import { Button } from '@latoon/ui/components/button';
import { Spinner } from '@latoon/ui/components/spinner';
import { LogIn } from 'lucide-react';
import { useTranslations } from 'next-intl';
import AuthFooter from '../auth-footer';
import { toast } from '@latoon/ui/components/sonner';

export function SignInForm() {
  const {
    handleSubmit,
    register,
    formState: { errors: formErrors, isSubmitting },
  } = useForm<signInFormType>({
    resolver: zodResolver(signInFormSchema),
  });
  const tAuth = useTranslations('Auth');

  const router = useRouter();
  const isShowPassword = useAuthFormStore((s) => s.isShowPassword);

  const onSubmit = async (formData: signInFormType) => {
    const callbackURL = process.env.NEXT_PUBLIC_CLIENT_URL;

    await authClient.signIn
      .email(
        { email: formData.email, password: formData.password, callbackURL },
        {
          onError: (ctx) => {
            // if (ctx.error.status === 403) {
            //   router.replace('/verify-email');
            // }

            const errorKeys: Record<number, string> = {
              401: tAuth('messages.invalidEmailOrPassword'),
              403: tAuth('messages.verifyEmail'),
              404: tAuth('messages.userNotFound'),
            };

            const messageKey = errorKeys[ctx.error.status];
            const errorMessage = messageKey && ctx.error.message;

            toast.error(errorMessage);
            toast.error(`${ctx.error.message}${ctx.error.status}`);
          },
        },
      )
      .catch((error) => {
        console.error(error);
        toast('error', error.message);
      });
  };

  return (
    <div className={'w-full max-w-md'}>
      <form onSubmit={handleSubmit(onSubmit)}>
        <FieldGroup className="mx-auto pb-6 max-w-85 gap-6">
          <Field className="text-center mt-20 mb-4">
            <h1 className="text-4xl font-semibold">{tAuth('signIn.title')}</h1>
          </Field>

          <Link href={'/providers'}>
            <Button
              variant={'outline'}
              type="button"
              className="py-5.5 w-full mx-auto cursor-pointer tracking-wider mb-4"
              disabled={isSubmitting}
            >
              {tAuth('providers.continueWith', {
                provider: tAuth('providers.provider'),
              })}
              <LogIn className="rtl:rotate-180" />
            </Button>
          </Link>

          <FieldSeparator>{tAuth('or')}</FieldSeparator>

          <FieldGroup className="mx-auto">
            <FieldSet disabled={isSubmitting}>
              <InputField
                fieldName="email"
                fieldLabel={tAuth('fields.email')}
                register={register('email')}
                type="email"
                placeholder={tAuth('placeholders.email')}
                fieldError={formErrors.email}
              />

              <div className="relative">
                <InputField
                  fieldName="password"
                  fieldLabel={tAuth('fields.password')}
                  register={register('password')}
                  type={!isShowPassword ? 'password' : 'text'}
                  placeholder={tAuth('placeholders.password')}
                  fieldError={formErrors.password}
                  showPasswordIcon
                />
                <Button
                  variant="ghost"
                  disabled={isSubmitting}
                  className="text-xs text  absolute -top-3 text-foreground end-0 dark:hover:bg-transparent"
                >
                  <Link
                    href="#"
                    onClick={() => toast.info('This feature is coming soon')}
                    className="border-b hover:text-blue-400 transition-[color]"
                  >
                    {tAuth('signIn.forgotPassword')}
                  </Link>
                </Button>
              </div>

              <Button
                type="submit"
                className="py-6 max-w-50 w-full mx-auto rounded-full cursor-pointer tracking-wider mt-2"
                disabled={isSubmitting}
              >
                {isSubmitting && <Spinner strokeWidth={5} />}
                {tAuth('signIn.submit')}
              </Button>
            </FieldSet>
          </FieldGroup>

          <AuthFooter />
        </FieldGroup>
      </form>
    </div>
  );
}
