'use client';

import { Chrome, Facebook } from 'lucide-react';
import {
  Field,
  FieldDescription,
  FieldGroup,
  FieldSeparator,
  FieldSet,
} from '@latoon/ui/components/field';
import { authClient } from '@/lib/auth-client';
import { cn } from '@/lib/utils';
import { useAuthFormStore } from '@/store/auth-form-store';
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { signupFormSchema } from '@contracts/shared/schemas/auth-schemas';
import { signupFormType } from '@contracts/shared/types/auth-types';
import { toast } from 'sonner';
import { Spinner } from '@latoon/ui/components/spinner';
import InputField from './input-field';
import OAuthButton from './oauth-button';
import { Button } from '@latoon/ui/components/button';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { AnimatePresence, motion } from 'framer-motion';

export function SignUpForm() {
  const {
    handleSubmit,
    watch,
    register,
    formState: { errors: formErrors, isSubmitting },
  } = useForm<signupFormType>({
    resolver: zodResolver(signupFormSchema),
    mode: 'onChange',
  });
  const router = useRouter();
  const isShowPassword = useAuthFormStore((s) => s.isShowPassword);

  const passwordValue = watch('password'); // track password input
  const isPasswordValid = !formErrors.password && passwordValue?.length >= 8;

  const onSubmit = async (formData: signupFormType) => {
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
            if (ctx.data.user) router.replace('/verify-email');
          },
          onError: (ctx) => {
            toast.error(
              ctx.error.status === 403
                ? 'Please verify your email address'
                : ctx.error.message,
            );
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
        <FieldGroup className="mx-auto pb-6">
          <Field className="text-center">
            <h1 className="text-2xl font-semibold">Welcome to Latoon</h1>
          </Field>

          <FieldSet
            className="grid gap-4 sm:grid-cols-2"
            disabled={isSubmitting}
          >
            <OAuthButton provider="Facebook" Icon={Facebook} />
            <OAuthButton provider="Google" Icon={Chrome} />
          </FieldSet>

          <FieldSeparator>Or</FieldSeparator>

          <FieldGroup className="max-w-85 mx-auto">
            <FieldSet disabled={isSubmitting} className="gap-5">
              <InputField
                fieldName={'name'}
                fieldLabel={'Full Name'}
                type={'text'}
                placeholder={'John Doe'}
                fieldError={formErrors.name}
                register={register('name')}
              />

              <InputField
                fieldName={'email'}
                fieldLabel={'Email'}
                register={register('email')}
                type={'email'}
                placeholder={'m@example.com'}
                fieldError={formErrors.email}
              />

              <div className="flex gap-6 flex-col">
                <InputField
                  fieldName={'password'}
                  fieldLabel={'Password'}
                  register={register('password')}
                  type={!isShowPassword ? 'password' : 'text'}
                  placeholder={'**********'}
                  fieldError={formErrors.password}
                  showPasswordIcon={true}
                />
                <AnimatePresence>
                  {isPasswordValid && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      // transition={{ duration: 0.3 }}
                    >
                      <InputField
                        fieldName={'confirmPassword'}
                        fieldLabel={'Confirm'}
                        register={register('confirmPassword')}
                        type={!isShowPassword ? 'password' : 'text'}
                        placeholder={'**********'}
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
              className="py-6 max-w-50 w-full mx-auto rounded-full cursor-pointer tracking-wider mt-4"
              disabled={isSubmitting}
              size={'sm'}
            >
              {isSubmitting && <Spinner strokeWidth={5} />}
              Sign Up
            </Button>

            <FieldDescription className="text-center">
              Already have an account? <Link href={'/sign-in'}>Sign In</Link>
            </FieldDescription>
          </FieldGroup>
        </FieldGroup>
      </form>
    </div>
  );
}
