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
    <Button variant="outline" type="button" className="py-5 cursor-pointer">
      <Icon />
      Continue with {provider}
    </Button>
  );
};

export default OAuthButton;
