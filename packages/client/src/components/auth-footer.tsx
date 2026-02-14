import { FieldDescription, FieldGroup } from '@latoon/ui/components/field';
import { Link } from '../i18n/navigation';
import { useTranslations } from 'next-intl';
import { cn } from '@latoon/ui/lib/utils';

const AuthFooter = ({
  isSignIn = true,
  className,
}: {
  isSignIn?: boolean;
  className?: string;
}) => {
  const tAuth = useTranslations('Auth');

  return (
    <FieldGroup className={cn('gap-5 max-w-90', className)}>
      <FieldDescription className="text-center">
        {isSignIn &&
          tAuth.rich('signInPrompt', {
            signIn: (chunks) => (
              <Link href="/sign-in" className="underline">
                {chunks}
              </Link>
            ),
          })}
      </FieldDescription>

      <FieldDescription className="text-center">
        {tAuth.rich('legal.full', {
          terms: (chunks) => (
            <Link href="#" className="underline">
              {chunks}
            </Link>
          ),
          privacy: (chunks) => (
            <Link href="#" className="underline">
              {chunks}
            </Link>
          ),
        })}
      </FieldDescription>
    </FieldGroup>
  );
};

export default AuthFooter;
