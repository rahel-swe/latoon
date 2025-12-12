/* eslint-disable @typescript-eslint/no-unused-vars */
import { Eye, GalleryVerticalEnd } from 'lucide-react';
import { BsFacebook, BsGoogle } from 'react-icons/bs';

import { Button } from '@/components/ui/button';
import {
  Field,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
  FieldSeparator,
} from '@/components/ui/field';
import Input from '@/components/form/input';
import { cn } from '@/lib/utils';
import { zodResolver } from '@hookform/resolvers/zod';
import { useState } from 'react';
import { useForm } from 'react-hook-form';
// import { authClient } from '@/lib/better-auth';
import { Link } from 'react-router-dom';
import { signupFormSchema, type signupFormType } from 'shared';
import { toast } from 'sonner';
import InputField from './form/input-field';
import OAuthButton from './form/oauth-button';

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

  const [isShowPassword, setIsShowPassword] = useState(false);

  const onSubmit = async (formData: signupFormType) => {
    // await authClient.signIn
    //   .email(formData, {
    //     redirect: 'follow',
    //     onSuccess: () => navigate('/app/dashboard'),
    //     onError: (ctx) => {
    //       toast('error', ctx.error.message);
    //     },
    //   })
    //   .catch((error) => {
    //     console.error(error);
    //     toast('error', error.message);
    //   });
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
            {...register('name')}
          />

          <InputField
            fieldName={'email'}
            fieldLabel={'Email'}
            {...register('email')}
            type={'email'}
            placeholder={'m@example.com'}
            fiedError={formErrors.email}
          />

          <div className="flex gap-2">
            <InputField
              fieldName={'password'}
              fieldLabel={'Password'}
              {...register('password')}
              type={isShowPassword ? 'password' : 'text'}
              placeholder={'**********'}
              fiedError={formErrors.password}
              showPasswordIcon={true}
              onShowPassword={() => setIsShowPassword(!isShowPassword)}
            />
            <InputField
              fieldName={'confirmPassword'}
              fieldLabel={'Confirm'}
              {...register('confirmPassword')}
              type={isShowPassword ? 'password' : 'text'}
              placeholder={'**********'}
              showPasswordIcon={true}
              fiedError={formErrors.confirmPassword}
              onShowPassword={() => setIsShowPassword(!isShowPassword)}
            />
          </div>

          <Button type="submit" className="rounded-full py-5.5 cursor-pointer">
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
