import { FieldDescription, FieldGroup } from '@latoon/ui/components/field';
import { Link } from '../i18n/navigation';
import { useTranslations } from 'next-intl';
import { cn } from '@latoon/ui/lib/utils';

interface AuthFooterProps {
   showSignUp?: boolean;
   className?: string;
}

const AuthFooter = ({ showSignUp = true, className }: AuthFooterProps) => {
   const tSignIn = useTranslations('Auth.signIn');
   const tSignUp = useTranslations('Auth.signUp');
   const tLegal = useTranslations('Auth.legal');

   return (
      <FieldGroup className={cn('gap-5 max-w-90', className)}>
         {/* Page Switch Prompt */}
         <FieldDescription className="text-center">
            {showSignUp ? (
               <>
                  {tSignIn('noAccount')}{' '}
                  <Link href="/sign-up" className="underline">
                     {tSignIn('signUpLink')}
                  </Link>
               </>
            ) : (
               <>
                  {tSignUp('haveAccount')}{' '}
                  <Link href="/sign-in" className="underline">
                     {tSignUp('signInLink')}
                  </Link>
               </>
            )}
         </FieldDescription>

         <FieldDescription className="text-center">
            {tLegal.rich('agreement', {
               terms: (chunks) => (
                  <Link href="/terms" className="underline">
                     {chunks}
                  </Link>
               ),
               privacy: (chunks) => (
                  <Link href="/privacy" className="underline">
                     {chunks}
                  </Link>
               ),
            })}
         </FieldDescription>
      </FieldGroup>
   );
};

export default AuthFooter;
