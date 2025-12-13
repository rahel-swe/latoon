import { GalleryVerticalEnd } from 'lucide-react';
import { BsFacebook, BsGoogle } from 'react-icons/bs';

import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import {
  Field,
  FieldDescription,
  FieldGroup,
  FieldSeparator,
} from '@/components/ui/field';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { authClient } from '@/lib/auth-client';
import { Link, useNavigate } from 'react-router-dom';
import { loginFormSchema, type loginFormType } from 'shared';
import OAuthButton from './oauth-button';
import InputField from './input-field';
import { useFormStore } from '@/store/form-store';
import { toast } from 'sonner';

export function LoginForm({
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
  const isShowPassword = useFormStore((s) => s.isShowPassword);

  const onSubmit = async (formData: loginFormType) => {
    await authClient.signIn
      .email(formData, {
        redirect: 'follow',
        onSuccess: () => navigate('/app/dashboard'),
        onError: (ctx) => {
          toast.error(ctx.error.message);
        },
      })
      .catch((error) => {
        toast.error(error.message);
      });
  };

  return (
    <div className={cn('flex flex-col gap-6 max-w-md', className)} {...props}>
      <form onSubmit={handleSubmit(onSubmit)}>
        <FieldGroup>
          <Field className="text-center">
            <a
              href={'#'}
              className="flex flex-col items-center gap-2 font-medium"
            >
              <div className="flex size-8 items-center justify-center">
                <GalleryVerticalEnd className="size-6" />
              </div>
            </a>
            <h1 className="text-xl font-bold">Welcome Back to Latoon</h1>
          </Field>

          <Field className="grid gap-4 sm:grid-cols-2">
            <OAuthButton provider="Facebook" Icon={BsFacebook} />
            <OAuthButton provider="Google" Icon={BsGoogle} />
          </Field>

          <FieldSeparator>Or</FieldSeparator>

          <InputField
            fieldName={'email'}
            fieldLabel={'Email'}
            registerProp={register('email')}
            type={'email'}
            placeholder={'m@example.com'}
            fiedError={formErrors.email}
          />

          <InputField
            fieldName={'password'}
            fieldLabel={'Password'}
            registerProp={register('password')}
            type={!isShowPassword ? 'password' : 'text'}
            placeholder={'**********'}
            fiedError={formErrors.password}
            showPasswordIcon={true}
          />

          <Button
            type="submit"
            className="rounded-full py-5.5 cursor-pointer"
            disabled={isSubmitting}
          >
            Login
          </Button>

          <FieldDescription className="text-center">
            Don&apos;t have an account? <Link to={'/auth/signup'}>Sign up</Link>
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
