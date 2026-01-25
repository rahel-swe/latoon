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
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { loginFormSchema } from '@contracts/shared/schemas/auth-schemas';
import type { loginFormType } from '@contracts/shared/types/auth-types';
import { toast } from 'sonner';
import InputField from './input-field';
import OAuthButton from './oauth-button';
import { Button } from '@latoon/ui/components/button';
import { Spinner } from '@latoon/ui/components/spinner';

export function SignInForm({
  className,
  ...props
}: React.ComponentProps<'div'>) {
  const {
    handleSubmit,
    register,
    formState: { errors: formErrors, isSubmitting },
  } = useForm<loginFormType>({
    resolver: zodResolver(loginFormSchema),
  });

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
              router.replace('/auth/verify-email');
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
    <div className={cn('flex flex-col gap-6 max-w-md', className)} {...props}>
      <form onSubmit={handleSubmit(onSubmit)}>
        <FieldGroup className="px-4">
          <Field className="text-center">
            <h1 className="text-2xl font-semibold">Welcome Back to Latoon</h1>
          </Field>

          <FieldSet
            className="grid gap-4 sm:grid-cols-2 mx-auto w-full"
            disabled={isSubmitting}
          >
            <OAuthButton provider="Facebook" Icon={Facebook} />
            <OAuthButton provider="Google" Icon={Chrome} />
          </FieldSet>

          <FieldSeparator>Or</FieldSeparator>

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
                className="text-xs text  absolute -top-3 text-foreground right-8"
              >
                <Link
                  href="#"
                  onClick={() => toast.info('This feature is coming soon')}
                  className="border-b hover:text-primary transition-[color]"
                >
                  Forgot Password
                </Link>
              </Button>
            </div>

            <Button
              type="submit"
              className="py-5.5 max-w-44 rounded-md w-full self-center cursor-pointer tracking-wider"
              disabled={isSubmitting}
              size="sm"
            >
              {isSubmitting && <Spinner strokeWidth={5} />}
              Sign In
            </Button>
          </FieldSet>

          <FieldDescription className="text-center">
            Don&apos;t have an account? <Link href="/sign-up">Sign up</Link>
          </FieldDescription>
        </FieldGroup>
      </form>

      <FieldDescription className="px-6 text-center">
        By clicking continue, you agree to our <a href="#">Terms of Service</a>{' '}
        and <a href="#">Privacy Policy</a>.
      </FieldDescription>
    </div>
  );
}
