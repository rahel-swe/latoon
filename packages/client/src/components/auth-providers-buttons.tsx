import { FieldGroup, FieldSeparator } from '@latoon/ui/components/field';
import { cn } from '@latoon/ui/lib/utils';
import OAuthButton from './form/oauth-button';
import { useTranslations } from 'next-intl';
import { Chrome, Facebook, Mail } from 'lucide-react';
import { Link } from '../i18n/navigation';

const AuthProvidersButtons = ({ className }: { className?: string }) => {
   const tAuth = useTranslations('Auth');

   return (
      <FieldGroup className={cn('gap-4 max-w-xs', className)}>
         <OAuthButton
            className="w-full"
            provider={tAuth('providers.facebook')}
            Icon={Facebook}
         />
         <OAuthButton
            className="w-full"
            provider={tAuth('providers.google')}
            Icon={Chrome}
         />
         <FieldSeparator className="">{tAuth('or')}</FieldSeparator>

         <Link href="/sign-up" className="w-full">
            <OAuthButton Icon={Mail} provider={tAuth('providers.email')} />
         </Link>
      </FieldGroup>
   );
};

export default AuthProvidersButtons;
