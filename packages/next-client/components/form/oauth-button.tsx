import { Button } from '@latoon/ui/components/button';
import type { LucideIcon } from 'lucide-react';

const OAuthButton = ({
  Icon,
  provider,
}: {
  Icon: LucideIcon;
  provider: string;
}) => {
  return (
    <Button
      variant="outline"
      type="button"
      className="py-5 max-w-85 cursor-pointer w-full place-self-center"
    >
      <Icon />
      Continue with {provider}
    </Button>
  );
};

export default OAuthButton;
