import { Button, buttonVariants } from '@latoon/ui/components/button';
import { cn } from '@latoon/ui/lib/utils';
import { VariantProps } from 'class-variance-authority';
import type { LucideIcon } from 'lucide-react';
import { useTranslations } from 'next-intl';

type OAuthButtonProps = {
   Icon: LucideIcon;
   variant?: 'default' | 'destructive' | 'outline' | 'secondary' | 'ghost';
   provider: string;
   onClick?: () => void;
} & React.ComponentProps<'button'> &
   VariantProps<typeof buttonVariants>;

const OAuthButton = ({
   Icon,
   provider,
   onClick,
   variant,
   className,
   ...props
}: OAuthButtonProps) => {
   const t = useTranslations('Auth.providers');

   return (
      <Button
         type="button"
         className={cn(
            'cursor-pointer py-6 border rounded-full w-full backdrop-blur-sm',
            className
         )}
         {...props}
         variant={variant ?? 'ghost'}
         onClick={onClick}
      >
         <Icon className={'size-5'} />
         {t('continueWith', { provider })}
      </Button>
   );
};

export default OAuthButton;
