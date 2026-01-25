import { Button } from '@latoon/ui/components/button';
import type { LucideIcon } from 'lucide-react';
import { toast } from 'sonner';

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
