'use client';

import { useLocaleDateFormatter } from '@/src/hooks/locale/use-locale-date-formatter';
import type { Post } from '@contracts/shared/types/post-type';
import { CardHeader } from '@latoon/ui/components/card';
import CustomAvatar from '../custom-avatar';
import LocaleStyledUserName from '../local-styled-username';
import EventTypeBadge from './event-type-badge';
import PostDropdownMenu from './post-dropdown-menu';

interface PostHeaderProps {
   post: Post;
}

const PostCardHeader = ({ post }: PostHeaderProps) => {
   const { author, type, createdAt, status, location } = post;
   const { fullDateTime } = useLocaleDateFormatter(createdAt);

   return (
      <CardHeader className="flex flex-row items-center justify-between px-2 sm:px-4">
         <div className="flex items-center gap-2">
            <CustomAvatar
               imageUrl={author.image}
               userName={author.name}
               className={'ms-4 sm:ms-2 size-10'}
            />
            <div>
               <LocaleStyledUserName
                  userName={author.name}
                  className="text-sm ms-auto"
               />
               <p className="text-xs text-muted-foreground">{fullDateTime}</p>
            </div>
         </div>

         <div className="flex items-center">
            <EventTypeBadge eventType={type} />
            <PostDropdownMenu
               media={post!.media}
               authorId={post.author._id}
               postId={post._id}
               postType={type}
               currentStatus={status}
               location={location}
            />
         </div>
      </CardHeader>
   );
};

export default PostCardHeader;
