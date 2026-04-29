'use client';

import { authClient } from '@/src/lib/auth-client';
import { useAuthStore } from '@/src/store/auth-store';
import { signUpFormSchema } from '@contracts/shared/schemas/auth-schema';
import {
   AuthErrorKeys,
   signUpFormType,
} from '@contracts/shared/types/auth-type';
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
import { AnimatePresence, motion } from 'framer-motion';
import { useTranslations, useLocale } from 'next-intl';
import { useRouter } from 'next/navigation';
import { useForm } from 'react-hook-form';
import AuthFooter from '../auth-footer';
import NavigateToProviders from '../navigate-to-providers';
import AppInputField from './app-input-field';
import { CURRENT_CLIENT_URL } from '@/src/lib/api-client';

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
   const isShowPassword = useAuthStore((s) => s.isShowPassword);
   const tAuth = useTranslations('Auth');
   const locale = useLocale();

   const passwordValue = watch('password');
   const isPasswordValid = !formErrors.password && passwordValue?.length >= 8;

   const onSubmit = async (formData: signUpFormType) => {
      const callbackURL = CURRENT_CLIENT_URL + `/${locale}/feed`;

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
               <Field className="text-center mt-26 mb-6">
                  <h1 className="text-4xl font-semibold">
                     {tAuth('signUp.title')}
                  </h1>
               </Field>

               <NavigateToProviders isDisabled={isSubmitting} />

               <FieldSeparator>{tAuth('or')}</FieldSeparator>

               <FieldSet disabled={isSubmitting} className="gap-5">
                  <AppInputField
                     fieldName={'name'}
                     fieldLabel={tAuth('fields.name')}
                     type={'text'}
                     placeholder={tAuth('placeholders.name')}
                     fieldError={formErrors.name}
                     translatedErrorMessage={tAuth(
                        formErrors.name?.message as AuthErrorKeys
                     )}
                     register={register('name')}
                  />

                  <AppInputField
                     fieldName={'email'}
                     fieldLabel={tAuth('fields.email')}
                     register={register('email')}
                     type={'email'}
                     placeholder={tAuth('placeholders.email')}
                     fieldError={formErrors.email}
                     translatedErrorMessage={tAuth(
                        formErrors.email?.message as AuthErrorKeys
                     )}
                  />

                  <div className="flex gap-6 flex-col">
                     <AppInputField
                        fieldName={'password'}
                        fieldLabel={tAuth('fields.password')}
                        register={register('password')}
                        type={!isShowPassword ? 'password' : 'text'}
                        placeholder={tAuth('placeholders.password')}
                        fieldError={formErrors.password}
                        translatedErrorMessage={tAuth(
                           formErrors.password?.message as AuthErrorKeys
                        )}
                        showPasswordIcon
                     />
                     <AnimatePresence>
                        {isPasswordValid && (
                           <motion.div
                              initial={{ opacity: 0, height: 0 }}
                              animate={{ opacity: 1, height: 'auto' }}
                              exit={{ opacity: 0, height: 0 }}
                           >
                              <AppInputField
                                 fieldName={'confirmPassword'}
                                 fieldLabel={tAuth('fields.confirmPassword')}
                                 register={register('confirmPassword')}
                                 type={!isShowPassword ? 'password' : 'text'}
                                 placeholder={tAuth('placeholders.password')}
                                 fieldError={formErrors.confirmPassword}
                                 translatedErrorMessage={tAuth(
                                    formErrors.confirmPassword
                                       ?.message as AuthErrorKeys
                                 )}
                                 showPasswordIcon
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
               <AuthFooter
                  isSignIn={false}
                  isSubmitting={isSubmitting}
                  className="mt-2"
               />
            </FieldGroup>
         </form>
      </div>
   );
}
