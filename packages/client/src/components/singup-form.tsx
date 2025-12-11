/* eslint-disable @typescript-eslint/no-unused-vars */
import { Eye, GalleryVerticalEnd } from 'lucide-react';
import { BsFacebook, BsGoogle } from 'react-icons/bs';

import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import {
  Field,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
  FieldSeparator,
} from '@/components/ui/field';
import { Input } from '@/components/ui/input';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useState } from 'react';
// import { authClient } from '@/lib/better-auth';
import z from 'zod';
import { toast } from 'sonner';
import { Link } from 'react-router-dom';

const formSchema = z
  .object({
    name: z
      .string()
      .trim()
      .nonempty('Please enter your full name')
      .min(2, ' Full Name must be at least 2 charecters.')
      .max(27, 'full name must be at most 27 charecters.'),
    email: z
      .string()
      .trim()
      .nonempty('Please enter your email')
      .email('Invalid email address.'),
    password: z
      .string()
      .nonempty('Please enter your password')
      .min(8, 'Password must be at least 8 charecters.')
      .max(20, 'Password must be at most 20 characters.'),
    confirmPassword: z.string(),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: 'Passwords do not match',
    path: ['confirmPassword'],
  });

export function SignupForm({
  className,
  ...props
}: React.ComponentProps<'div'>) {
  const {
    handleSubmit,
    register,
    formState: { errors: formErrors, isSubmitting },
  } = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
  });

  const [isShowPassword, setIsShowPassword] = useState(false);

  const onSubmit = async (formData: z.infer<typeof formSchema>) => {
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

          <Field className="grid gap-4 sm:grid-cols-2">
            <Button
              variant="outline"
              type="button"
              className="rounded-full py-5 cursor-pointer"
              onClick={() => {
                toast.info('Failsfj ldjfakl', {
                  closeButton: true,
                });
              }}
            >
              <BsFacebook size={18} />
              Continue with Facebook
            </Button>
            <Button
              variant="outline"
              type="button"
              className="rounded-full py-5 cursor-pointer"
            >
              <BsGoogle size={18} />
              Continue with Google
            </Button>
          </Field>
          <FieldSeparator>Or</FieldSeparator>

          <Field>
            <FieldLabel htmlFor="name">Full Name</FieldLabel>
            <Input
              {...register('name')}
              id="name"
              type="text"
              placeholder="John Doe"
              className="rounded-full py-5.5 "
              aria-invalid={formErrors.name && true}
              required
            />
            {formErrors.name && <FieldError errors={[formErrors.name]} />}
          </Field>

          <Field>
            <FieldLabel htmlFor="email">Email</FieldLabel>
            <Input
              id="email"
              {...register('email')}
              type="email"
              placeholder="m@example.com"
              aria-invalid={formErrors.email && true}
              className="rounded-full py-5.5 "
              required
            />
            {formErrors && <FieldError errors={[formErrors.email]} />}
          </Field>
          <Field>
            <FieldLabel htmlFor="password">Password</FieldLabel>
            <div className="relative">
              <Input
                id="password"
                type="password"
                {...register('password')}
                aria-invalid={formErrors.password && true}
                placeholder="**********"
                className="rounded-full py-5.5 text-xl"
                required
              />
              <Button
                className="absolute top-1.5 right-2 hover:bg-transparent cursor-pointer"
                variant="ghost"
                size="icon"
                type="button"
              >
                <Eye className="size-5" />
              </Button>
            </div>
            {formErrors && <FieldError errors={[formErrors.password]} />}
          </Field>
          <Field>
            <Button
              type="submit"
              className="rounded-full py-5.5 cursor-pointer"
            >
              Signup
            </Button>
          </Field>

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
