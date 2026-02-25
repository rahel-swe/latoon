import {
  useLikePostMutation,
  useUnlikePostMutation,
} from '@/src/queries/likes-queries';
import { Toggle } from '@latoon/ui/components/toggle';
import { cn } from '@latoon/ui/lib/utils';
import { Heart } from 'lucide-react';

const PostLike = ({
  postId,
  isLiked,
}: {
  postId: string;
  isLiked: boolean;
}) => {
  const { mutate: likePost } = useLikePostMutation();
  const { mutate: unLikePost } = useUnlikePostMutation();

  return (
    <Toggle
      pressed={isLiked}
      onPressedChange={() => (isLiked ? unLikePost(postId) : likePost(postId))}
      aria-label="Like post"
      className={cn(
        'cursor-pointer data-[state=on]:bg-transparent  data-[state=on]:*:[svg]:stroke-destructive data-[state=on]:*:[svg]:fill-destructive',
      )}
    >
      <Heart className="size-5" />
    </Toggle>
  );
};

export default PostLike;
