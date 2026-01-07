import type { LucideIcon } from 'lucide-react';
import { Button } from '../ui/button';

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
      className="py-5 cursor-pointer max-w-90 w-full place-self-center"
    >
      <Icon />
      Continue with {provider}
    </Button>
  );
};

export default OAuthButton;
