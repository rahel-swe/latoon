import { Badge } from '../ui/badge';
import type { PostType } from 'shared';

// eslint-disable-next-line react-refresh/only-export-components
export const postTypeColors: Record<PostType, string> = {
  lost: 'bg-lost text-lost-foreground',
  found: 'bg-found text-found-foreground',
  notice: 'bg-notice text-notice-foreground',
  help_request: 'bg-help_request text-help_request-foreground',
  help_offer: 'bg-help_offer text-help_offer-foreground',
  emergency: 'bg-emergency text-emergency-foreground',
  news: 'bg-news text-news-foreground',
};

const PostTypeBadge = ({ postType }: { postType?: PostType }) => {
  return <Badge className={postTypeColors[postType]}>#{postType}</Badge>;
};

export default PostTypeBadge;
