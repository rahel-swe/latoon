import { Like } from '@contracts/shared/types/post-types';
import {
  AvatarGroup,
  Avatar,
  AvatarGroupCount,
  AvatarFallback,
  AvatarImage,
} from '@latoon/ui/components/avatar';
import { User2 } from 'lucide-react';

const LikesAvatars = ({
  likes,
  isLikesLoading,
}: {
  likes?: Like[];
  isLikesLoading: boolean;
}) => {
  if (isLikesLoading) return null;

  if (!likes || likes?.length < 1)
    return (
      <Avatar>
        <AvatarFallback>
          <User2 />
        </AvatarFallback>
      </Avatar>
    );

  return (
    <AvatarGroup>
      {likes.slice(0, 3).map(({ user }) => (
        <Avatar key={user._id}>
          <AvatarImage src={user.image} />
          <AvatarFallback>hi</AvatarFallback>
        </Avatar>
      ))}
      {likes.length > 3 && (
        <AvatarGroupCount>+{likes.length - 3}</AvatarGroupCount>
      )}
    </AvatarGroup>
  );
};

export default LikesAvatars;
