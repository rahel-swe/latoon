'use client';

import { FieldDescription, FieldGroup } from '@latoon/ui/components/field';
import { cn } from '@latoon/ui/lib/utils';
import { useTranslations } from 'next-intl';
import { Link } from '../i18n/navigation';

interface AuthFooterProps {
   isSignIn: boolean;
   isSubmitting?: boolean;
   className?: string;
}

const AuthFooter = ({ isSignIn, isSubmitting, className }: AuthFooterProps) => {
   const tSignIn = useTranslations('Auth.signIn');
   const tSignUp = useTranslations('Auth.signUp');
   const tLegal = useTranslations('Auth.legal');

   return (
      <FieldGroup
         className={cn('gap-5 max-w-90', className)}
         aria-disabled={!isSubmitting}
      >
         {/* Page Switch Prompt */}
         <FieldDescription className="text-center">
            {isSignIn ? (
               <>
                  {tSignIn('noAccount')}{' '}
                  <Link
                     href="/sign-up"
                     aria-disabled={isSubmitting}
                     className="underline"
                     onClick={(e) => isSubmitting && e.preventDefault()}
                  >
                     {tSignIn('signUpLink')}
                  </Link>
               </>
            ) : (
               <>
                  {tSignUp('haveAccount')}{' '}
                  <Link
                     href="/sign-in"
                     aria-disabled={isSubmitting}
                     className="underline"
                     onClick={(e) => isSubmitting && e.preventDefault()}
                  >
                     {tSignUp('signInLink')}
                  </Link>
               </>
            )}
         </FieldDescription>

         <FieldDescription className="text-center">
            {tLegal.rich('agreement', {
               terms: (chunks) => (
                  <Link
                     href="/terms"
                     className="underline"
                     onClick={(e) => isSubmitting && e.preventDefault()}
                  >
                     {chunks}
                  </Link>
               ),
               privacy: (chunks) => (
                  <Link
                     href="/privacy"
                     className="underline"
                     onClick={(e) => isSubmitting && e.preventDefault()}
                  >
                     {chunks}
                  </Link>
               ),
            })}
         </FieldDescription>
      </FieldGroup>
   );
};

export default AuthFooter;
