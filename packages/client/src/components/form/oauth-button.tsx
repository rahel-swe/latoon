import { Button, buttonVariants } from '@latoon/ui/components/button';
import { cn } from '@latoon/ui/lib/utils';
import { VariantProps } from 'class-variance-authority';
import type { LucideIcon } from 'lucide-react';
import { useTranslations } from 'next-intl';

type OAuthButtonProps = {
  Icon: LucideIcon;
  provider: string;
  onClick?: () => void;
} & React.ComponentProps<'button'> &
  VariantProps<typeof buttonVariants>;

const OAuthButton = ({
  Icon,
  provider,
  onClick,
  className,
  ...props
}: OAuthButtonProps) => {
  const t = useTranslations('WelcomePage.providers');

  return (
    <Button
      type="button"
      className={cn('cursor-pointer py-5.5', className)}
      {...props}
      onClick={onClick}
    >
      <Icon />
      {t('continueWith', { provider })}
    </Button>
  );
};

export default OAuthButton;
