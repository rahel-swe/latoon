import { Map } from 'lucide-react';
import { DropdownMenuItem } from '../ui/dropdown-menu';

const PostMenuLocationItem = ({ locationUrl }: { locationUrl?: string }) => {
  if (!locationUrl) return null;

  return (
    <DropdownMenuItem
      aria-label="View location"
      onClick={() => window.open(locationUrl, '_blank')}
    >
      <Map /> Open Location
    </DropdownMenuItem>
  );
};

export default PostMenuLocationItem;
