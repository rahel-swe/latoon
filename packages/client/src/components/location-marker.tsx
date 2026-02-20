import { PostType } from '@contracts/shared/types/post-types';
import { cn } from '@latoon/ui/lib/utils';
import { POST_TYPES_ITEMS } from '../constants/post-types-items';

const LocationMarker = ({ type }: { type: PostType }) => {
  const postTypeItems = Object.fromEntries(
    POST_TYPES_ITEMS.map((item) => [item.key, item]),
  );
  const { icon: Icon, textColor } = postTypeItems[type];

  return (
    <div className="relative flex items-center justify-center">
      <div className={cn(' h-10 w-10 rounded-full absolute bg-background')} />
      <div
        className={cn(
          'h-10 w-10 rounded-full animate-[scaleLoop_2s_ease-in-out_infinite] absolute bg-secondary z-10',
        )}
      />

      <Icon className={cn('h-5 w-5 z-50', textColor)} />
    </div>
  );
};

export default LocationMarker;
