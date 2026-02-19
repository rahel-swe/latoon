import { Badge } from '@latoon/ui/components/badge';
import type { PostType } from '@contracts/shared/types/post-types';
import { POST_TYPES_ITEMS } from '@/src/constants/post-types-items';
import { cn } from '@latoon/ui/lib/utils';

const PostTypeBadge = ({ postType }: { postType: PostType }) => {
  const postTypeObj = Object.fromEntries(
    POST_TYPES_ITEMS.map((item) => [item.key, item]),
  );

  const typeItem = postTypeObj[postType];

  return (
    <Badge
      className={cn(
        typeItem?.bgColor ?? 'bg-gray-200',
        'text-black/70 dark:text-black/90',
      )}
    >
      #{postType}
    </Badge>
  );
};

export default PostTypeBadge;
