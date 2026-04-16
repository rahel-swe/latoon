'use client';

import { authClient } from '@/src/lib/auth-client';
import { useAuthStore } from '@/src/store/auth-store';
import { signInFormSchema } from '@contracts/shared/schemas/auth-schema';
import type { signInFormType } from '@contracts/shared/types/auth-type';
import { zodResolver } from '@hookform/resolvers/zod';
import { Button } from '@latoon/ui/components/button';
import {
   Field,
   FieldGroup,
   FieldSeparator,
   FieldSet,
} from '@latoon/ui/components/field';
import { toast } from '@latoon/ui/components/sonner';
import { Spinner } from '@latoon/ui/components/spinner';
import { useTranslations, useLocale } from 'next-intl';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useForm } from 'react-hook-form';
import AuthFooter from '../auth-footer';
import NavigateToProviders from '../navigate-to-providers';
import AppInputField from './app-input-field';

export function SignInForm() {
   const {
      handleSubmit,
      register,
      formState: { errors: formErrors, isSubmitting },
   } = useForm<signInFormType>({
      resolver: zodResolver(signInFormSchema),
   });
   const tAuth = useTranslations('Auth');
   const locale = useLocale();

   const router = useRouter();
   const isShowPassword = useAuthStore((s) => s.isShowPassword);

   const onSubmit = async (formData: signInFormType) => {
      const callbackURL =
         process.env.NEXT_PUBLIC_CLIENT_URL + `/${locale}/feed`;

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
                  const errorMessage = messageKey ?? ctx.error.message;

                  toast.error(errorMessage);
               },
            }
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
                  <h1 className="text-4xl font-semibold">
                     {tAuth('signIn.title')}
                  </h1>
               </Field>

               <NavigateToProviders isDisabled={isSubmitting} />

               <FieldSeparator>{tAuth('or')}</FieldSeparator>

               <FieldGroup className="mx-auto">
                  <FieldSet disabled={isSubmitting}>
                     <AppInputField
                        fieldName="email"
                        fieldLabel={tAuth('fields.email')}
                        register={register('email')}
                        type="email"
                        placeholder={tAuth('placeholders.email')}
                        fieldError={formErrors.email}
                     />

                     <div className="relative">
                        <AppInputField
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
                           className="text-xs text  absolute -top-3 text-foreground inset-e-0 dark:hover:bg-transparent"
                        >
                           <Link
                              href="#"
                              onClick={() =>
                                 toast.info('This feature is coming soon')
                              }
                              className="border-b hover:opacity-70 transition-[color]"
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
                        {tAuth('signIn.submit')}
                        {isSubmitting && <Spinner strokeWidth={5} />}
                     </Button>
                  </FieldSet>
               </FieldGroup>

               <AuthFooter />
            </FieldGroup>
         </form>
      </div>
   );
}
