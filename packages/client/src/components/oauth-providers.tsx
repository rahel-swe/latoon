import { FieldGroup, FieldSeparator } from '@latoon/ui/components/field';
import { cn } from '@latoon/ui/lib/utils';
import OAuthButton from './form/oauth-button';
import { useTranslations } from 'next-intl';
import { Chrome, Facebook, Mail } from 'lucide-react';
import { Link } from '../i18n/navigation';

const OAuthProviders = ({ className }: { className?: string }) => {
  const tAuth = useTranslations('Auth');
  const tWelcome = useTranslations('WelcomePage');

  return (
    <FieldGroup className={cn('gap-4', className)}>
      <OAuthButton provider={tAuth('providers.facebook')} Icon={Facebook} />
      <OAuthButton provider={tAuth('providers.google')} Icon={Chrome} />
      <FieldSeparator>{tWelcome('or')}</FieldSeparator>

      <Link href="/sign-up" className="w-full">
        <OAuthButton
          variant="outline"
          Icon={Mail}
          provider={tAuth('providers.email')}
          className="w-full backdrop-blur-sm"
        />
      </Link>
    </FieldGroup>
  );
};

export default OAuthProviders;
