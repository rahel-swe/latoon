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
import { loginFormSchema } from '@contracts/shared/schemas/auth-schemas';
import type { loginFormType } from '@contracts/shared/types/auth-types';
import { toast } from 'sonner';
import InputField from './input-field';
import { Button } from '@latoon/ui/components/button';
import { Spinner } from '@latoon/ui/components/spinner';
import { LogIn } from 'lucide-react';
import { useTranslations } from 'next-intl';

export function SignInForm() {
  const {
    handleSubmit,
    register,
    formState: { errors: formErrors, isSubmitting },
  } = useForm<loginFormType>({
    resolver: zodResolver(loginFormSchema),
  });
  const tAuth = useTranslations('Auth.providers');
  const tWelcome = useTranslations('WelcomePage');

  const router = useRouter();
  const isShowPassword = useAuthFormStore((s) => s.isShowPassword);

  const onSubmit = async (formData: loginFormType) => {
    const callbackURL = process.env.NEXT_PUBLIC_CLIENT_URL;

    await authClient.signIn
      .email(
        { email: formData.email, password: formData.password, callbackURL },
        {
          onError: (ctx) => {
            if (ctx.error.status === 403) {
              router.replace('/verify-email');
            }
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
        <FieldGroup className="mx-auto pb-6 max-w-85 gap-6">
          <Field className="text-center mt-20">
            <h1 className="text-4xl font-semibold">Welcome Back to Latoon!</h1>
          </Field>

          <Link href={'/providers'}>
            <Button
              variant={'outline'}
              className="py-5.5 w-full mx-auto cursor-pointer tracking-wider mb-4"
              disabled={isSubmitting}
            >
              {tAuth('continueWith', { provider: 'Providers' })} <LogIn />
            </Button>
          </Link>

          <FieldSeparator>{tWelcome('or')}</FieldSeparator>

          <FieldGroup className="mx-auto">
            <FieldSet disabled={isSubmitting}>
              <InputField
                fieldName="email"
                fieldLabel="Email"
                register={register('email')}
                type="email"
                placeholder="m@example.com"
                fieldError={formErrors.email}
              />

              <div className="relative">
                <InputField
                  fieldName="password"
                  fieldLabel="Password"
                  register={register('password')}
                  type={!isShowPassword ? 'password' : 'text'}
                  placeholder="**********"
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
                    Forgot Password
                  </Link>
                </Button>
              </div>

              <Button
                type="submit"
                className="py-6 max-w-50 w-full mx-auto rounded-full cursor-pointer tracking-wider mt-2"
                disabled={isSubmitting}
              >
                {isSubmitting && <Spinner strokeWidth={5} />}
                Sign In
              </Button>
            </FieldSet>
          </FieldGroup>

          <FieldDescription className="text-center">
            Don&apos;t have an account? <Link href="/sign-up">Sign up</Link>
          </FieldDescription>
        </FieldGroup>
      </form>
    </div>
  );
}
