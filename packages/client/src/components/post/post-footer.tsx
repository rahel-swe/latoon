import { Bookmark, Heart, MessageCircle, Share2 } from 'lucide-react';
import type { Post } from 'shared';
import { Button } from '../ui/button';
import { CardFooter } from '../ui/card';

interface PostFooterProps {
  post: Post;
}

const PostFooter = ({ post }: PostFooterProps) => {
  const { likesCount, commentsCount, sharesCount, savesCount } = post;

  return (
    <CardFooter className="flex items-center justify-between border-t">
      <div className="flex items-center justify-center gap-4 mx-auto">
        <Button variant="ghost" size="sm" aria-label="Like post">
          <Heart className="mr-1" />
          <span className="text-xs">{likesCount ?? 0}</span>
        </Button>

        <Button variant="ghost" size="sm" aria-label="Comment on post">
          <MessageCircle className="mr-1" />
          <span className="text-xs">{commentsCount ?? 0}</span>
        </Button>

        <Button variant="ghost" size="sm" aria-label="Share post">
          <Share2 className="mr-1" />
          <span className="text-xs">{sharesCount ?? 0}</span>
        </Button>

        <Button variant="ghost" size="sm" aria-label="Save post">
          <Bookmark className="mr-1" />
          <span className="text-xs">{savesCount ?? 0}</span>
        </Button>
      </div>
    </CardFooter>
  );
};

export default PostFooter;
