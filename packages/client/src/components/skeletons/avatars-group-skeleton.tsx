import { useLocaleNumberFormatter } from '@/src/hooks/locale/use-locale-number-formatter';
import {
  AvatarGroup,
  Avatar,
  AvatarGroupCount,
} from '@latoon/ui/components/avatar';

const AvatarsGroupSkeleton = () => {
  const { formatNumber } = useLocaleNumberFormatter();

  return (
    <AvatarGroup className="flex -space-x-2">
      {Array.from({ length: 3 }).map((_, idx) => (
        <Avatar
          size="sm"
          key={idx}
          className=" rounded-full bg-primary/20 animate-pulse"
        />
      ))}

      <AvatarGroupCount className="text-xs text-center py-auto">
        +{formatNumber(0)}
      </AvatarGroupCount>
    </AvatarGroup>
  );
};

export default AvatarsGroupSkeleton;
