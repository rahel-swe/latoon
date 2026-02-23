import { Badge } from '@latoon/ui/components/badge';
import type { PostType } from '@contracts/shared/types/post-types';
import { POST_TYPE_BY_KEY } from '@/src/constants/post-types-items';
import { cn } from '@latoon/ui/lib/utils';
import { useTranslations } from 'next-intl';

const PostTypeBadge = ({ postType }: { postType: PostType }) => {
  const tPostType = useTranslations('Feed.postTypes');

  const typeItem = POST_TYPE_BY_KEY[postType];

  return (
    <Badge
      className={cn(
        typeItem?.bgColor ?? 'bg-gray-200',
        'text-black/70 dark:text-black/90',
      )}
    >
      #{tPostType(`${typeItem.key ?? 'question'}.label`)}
    </Badge>
  );
};

export default PostTypeBadge;
