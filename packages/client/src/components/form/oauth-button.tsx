import { Button } from '../ui/button';
import type { IconType } from 'react-icons/lib';

const OAuthButton = ({
  Icon,
  provider,
}: {
  Icon: IconType;
  provider: string;
}) => {
  return (
    <Button
      variant="outline"
      type="button"
      className="rounded-full py-5 cursor-pointer"
    >
      <Icon />
      Continue with {provider}
    </Button>
  );
};

export default OAuthButton;
