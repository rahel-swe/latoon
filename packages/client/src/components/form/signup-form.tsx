import { GalleryVerticalEnd } from 'lucide-react';
import { BsFacebook, BsGoogle } from 'react-icons/bs';

import { Button } from '@/components/ui/button';
import {
  Field,
  FieldDescription,
  FieldGroup,
  FieldSeparator,
} from '@/components/ui/field';
import { cn } from '@/lib/utils';
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { authClient } from '@/lib/auth-client';
import { useFormStore } from '@/store/form-store';
import { Link, useNavigate } from 'react-router-dom';
import { signupFormSchema, type signupFormType } from 'shared';
import InputField from './input-field';
import OAuthButton from './oauth-button';
import { toast } from 'sonner';

import { type ErrorContext } from 'better-auth/react';

export function SignupForm({
  className,
  ...props
}: React.ComponentProps<'div'>) {
  const {
    handleSubmit,
    register,
    formState: { errors: formErrors, isSubmitting },
  } = useForm<signupFormType>({
    resolver: zodResolver(signupFormSchema),
  });
  const navigate = useNavigate();
  const isShowPassword = useFormStore((s) => s.isShowPassword);

  const onSubmit = async (formData: signupFormType) => {
    await authClient.signIn
      .email(formData, {
        redirect: 'follow',
        onSuccess: () => navigate('/app/dashboard'),
        onError: (ctx: ErrorContext) => {
          toast.error(`${ctx.error.message}`);
          console.log(ctx);
        },
      })
      .catch((error) => {
        console.error(error);
        toast('error', error.message);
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
            <h1 className="text-xl font-bold">Welcome to Latoon</h1>
          </Field>

          <div className="grid gap-4 sm:grid-cols-2">
            <OAuthButton provider="Facebook" Icon={BsFacebook} />
            <OAuthButton provider="Google" Icon={BsGoogle} />
          </div>

          <FieldSeparator>Or</FieldSeparator>

          <InputField
            fieldName={'name'}
            fieldLabel={'Full Name'}
            type={'text'}
            placeholder={'John Doe'}
            fiedError={formErrors.name}
            registerProp={register('name')}
          />

          <InputField
            fieldName={'email'}
            fieldLabel={'Email'}
            registerProp={register('email')}
            type={'email'}
            placeholder={'m@example.com'}
            fiedError={formErrors.email}
          />

          <div className="flex gap-2">
            <InputField
              fieldName={'password'}
              fieldLabel={'Password'}
              registerProp={register('password')}
              type={!isShowPassword ? 'password' : 'text'}
              placeholder={'**********'}
              fiedError={formErrors.password}
              showPasswordIcon={true}
            />
            <InputField
              fieldName={'confirmPassword'}
              fieldLabel={'Confirm'}
              registerProp={register('confirmPassword')}
              type={!isShowPassword ? 'password' : 'text'}
              placeholder={'**********'}
              showPasswordIcon={true}
              fiedError={formErrors.confirmPassword}
            />
          </div>

          <Button
            type="submit"
            className="rounded-full py-5.5 cursor-pointer"
            disabled={isSubmitting}
          >
            Signup
          </Button>

          <FieldDescription className="text-center">
            Already have an account? <Link to={'/auth/login'}>Login</Link>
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
