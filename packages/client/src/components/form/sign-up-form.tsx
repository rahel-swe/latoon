'use client';

import { authClient } from '@/src/lib/auth-client';
import { useAuthFormStore } from '@/src/store/auth-form-store';
import { signUpFormSchema } from '@contracts/shared/schemas/auth-schemas';
import { signUpFormType } from '@contracts/shared/types/auth-types';
import { zodResolver } from '@hookform/resolvers/zod';
import { Button } from '@latoon/ui/components/button';
import {
  Field,
  FieldGroup,
  FieldSeparator,
  FieldSet,
} from '@latoon/ui/components/field';
import { Spinner } from '@latoon/ui/components/spinner';
import { AnimatePresence, motion } from 'framer-motion';
import { LogIn } from 'lucide-react';
import { useTranslations } from 'next-intl';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useForm } from 'react-hook-form';
import AuthFooter from '../auth-footer';
import InputField from './input-field';
import { toast } from '@latoon/ui/components/sonner';

export function SignUpForm() {
  const {
    handleSubmit,
    watch,
    register,
    formState: { errors: formErrors, isSubmitting },
  } = useForm<signUpFormType>({
    resolver: zodResolver(signUpFormSchema),
    mode: 'onChange',
  });
  const router = useRouter();
  const isShowPassword = useAuthFormStore((s) => s.isShowPassword);
  const tAuth = useTranslations('Auth');

  const passwordValue = watch('password');
  const isPasswordValid = !formErrors.password && passwordValue?.length >= 8;

  const onSubmit = async (formData: signUpFormType) => {
    const callbackURL = process.env.NEXT_PUBLIC_CLIENT_URL;

    await authClient.signUp
      .email(
        {
          email: formData.email,
          name: formData.name,
          password: formData.password,
          callbackURL,
        },
        {
          onSuccess: (ctx) => {
            router.replace('/feed');
            // if (ctx.data.user) router.replace('/verify-email');
          },
          onError: (ctx) => {
            const errorKeys: Record<number, string> = {
              422: tAuth('messages.userAlreadyExists'),
              403: tAuth('messages.verifyEmail'),
            };

            const messageKey = errorKeys[ctx.error.status];
            const errorMessage = messageKey && ctx.error.message;

            toast.error(errorMessage);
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
          <Field className="text-center mt-26 mb-6">
            <h1 className="text-4xl font-semibold">{tAuth('signUp.title')}</h1>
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

          <FieldSet disabled={isSubmitting} className="gap-5">
            <InputField
              fieldName={'name'}
              fieldLabel={tAuth('fields.name')}
              type={'text'}
              placeholder={tAuth('placeholders.name')}
              fieldError={formErrors.name}
              register={register('name')}
            />

            <InputField
              fieldName={'email'}
              fieldLabel={tAuth('fields.email')}
              register={register('email')}
              type={'email'}
              placeholder={tAuth('placeholders.email')}
              fieldError={formErrors.email}
            />

            <div className="flex gap-6 flex-col">
              <InputField
                fieldName={'password'}
                fieldLabel={tAuth('fields.password')}
                register={register('password')}
                type={!isShowPassword ? 'password' : 'text'}
                placeholder={tAuth('placeholders.password')}
                fieldError={formErrors.password}
                showPasswordIcon={true}
              />
              <AnimatePresence>
                {isPasswordValid && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                  >
                    <InputField
                      fieldName={'confirmPassword'}
                      fieldLabel={tAuth('fields.confirmPassword')}
                      register={register('confirmPassword')}
                      type={!isShowPassword ? 'password' : 'text'}
                      placeholder={tAuth('placeholders.password')}
                      showPasswordIcon={true}
                      fieldError={formErrors.confirmPassword}
                    />
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </FieldSet>
          <Button
            type="submit"
            className="py-6 max-w-50 w-full mx-auto rounded-full cursor-pointer tracking-wider mt-2"
            disabled={isSubmitting}
            size={'sm'}
          >
            {isSubmitting && <Spinner strokeWidth={5} />}
            {tAuth('signUp.submit')}
          </Button>
          <AuthFooter showSignUp={false} className="mt-2" />
        </FieldGroup>
      </form>
    </div>
  );
}
