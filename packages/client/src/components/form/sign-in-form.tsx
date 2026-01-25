import { Chrome, Facebook } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  Field,
  FieldDescription,
  FieldGroup,
  FieldSeparator,
  FieldSet,
} from '@/components/ui/field';
import { authClient } from '@/lib/auth-client';
import { cn } from '@/lib/utils';
import { useAuthFormStore } from '@/store/auth-form-store';
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { Link, useNavigate } from 'react-router-dom';
import { loginFormSchema } from '@contracts/shared/schemas/auth-schemas';
import { type loginFormType } from '@contracts/shared/types/auth-types';
import { toast } from 'sonner';
import { Spinner } from '../ui/spinner';
import InputField from './input-field';
import OAuthButton from './oauth-button';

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
  const navigate = useNavigate();
  const isShowPassword = useAuthFormStore((s) => s.isShowPassword);

  const onSubmit = async (formData: loginFormType) => {
    const mode = import.meta.env.MODE;
    await authClient.signIn
      .email(
        {
          email: formData.email,
          password: formData.password,
          callbackURL:
            mode === 'production'
              ? 'https://latoon-web.vercel.app/feed'
              : 'http://localhost:5173/feed',
        },
        {
          onError: (ctx) => {
            if (ctx.error.status === 403)
              navigate('/auth/verify-email', {
                viewTransition: true,
                replace: true,
              });

            toast.error(
              ctx.error.status === 403
                ? 'Please verify your email address'
                : ctx.error.message,
            );
          },
        },
      )
      .catch((error) => {
        toast.error(error.message);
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
            className="grid gap-4 sm:grid-cols-2 mx-auto w-full "
            disabled={isSubmitting}
          >
            <OAuthButton provider="Facebook" Icon={Facebook} />
            <OAuthButton provider="Google" Icon={Chrome} />
          </FieldSet>

          <FieldSeparator>Or</FieldSeparator>

          <FieldSet disabled={isSubmitting}>
            <InputField
              fieldName={'email'}
              fieldLabel={'Email'}
              register={register('email')}
              type={'email'}
              placeholder={'m@example.com'}
              fieldError={formErrors.email}
            />

            <div className="flex flex-col relative">
              <InputField
                fieldName={'password'}
                fieldLabel={'Password'}
                register={register('password')}
                type={!isShowPassword ? 'password' : 'text'}
                placeholder={'**********'}
                fieldError={formErrors.password}
                showPasswordIcon={true}
              />

              <Button variant={'ghost'} disabled={isSubmitting}>
                <Link
                  to="#"
                  onClick={() => toast.info('This feature is comming soon')}
                  className="text-xs border-b absolute -top-1 right-10 hover:text-primary transition-[color]"
                >
                  Forgot Password
                </Link>
              </Button>
            </div>

            <Button
              type="submit"
              className="py-5.5 max-w-44 rounded-md w-full self-center cursor-pointer tracking-wider"
              disabled={isSubmitting}
              size={'sm'}
            >
              {isSubmitting && <Spinner strokeWidth={5} />}
              Sing In
            </Button>
          </FieldSet>
          <FieldDescription className="text-center">
            Don&apos;t have an account?{' '}
            <Link to={'/auth/signup'} viewTransition>
              Sign up
            </Link>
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
