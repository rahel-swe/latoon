import { Button, buttonVariants } from '@latoon/ui/components/button';
import { cn } from '@latoon/ui/lib/utils';
import { VariantProps } from 'class-variance-authority';
import type { LucideIcon } from 'lucide-react';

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
  return (
    <Button
      type="button"
      className={cn('cursor-pointer py-5.5', className)}
      {...props}
      onClick={onClick}
    >
      <Icon />
      Continue with {provider}
    </Button>
  );
};

export default OAuthButton;
