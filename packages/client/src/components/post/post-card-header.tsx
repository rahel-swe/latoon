import {
  Avatar,
  AvatarFallback,
  AvatarImage,
} from "@latoon/ui/components/avatar";
import type { Post } from "@contracts/shared/types/post-types";
import { CardHeader } from "@latoon/ui/components/card";
import PostDropdownMenu from "./post-dropdown-menu";
import EventTypeBadge from "./event-type-badge";
import { useLocaleDateFormatter } from "@/src/hooks/locale/use-locale-date-formatter";
import { cn } from "@latoon/ui/lib/utils";
import { useLocaleTextStyle } from "@/src/hooks/locale/use-locale-text-style";

interface PostHeaderProps {
  post: Post;
}

const PostCardHeader = ({ post }: PostHeaderProps) => {
  const { author, type, createdAt, status, location } = post;
  const { fullDateTime } = useLocaleDateFormatter(createdAt);
  const { localeStyle } = useLocaleTextStyle();

  return (
    <CardHeader className="flex flex-row items-center justify-between px-2 sm:px-6">
      <div className="flex items-center gap-2">
        <Avatar className="ms-4 sm:ms-2 size-10">
          <AvatarImage src={author.image} alt={author._id} />
          <AvatarFallback
            dir={localeStyle(post.author.name).dir}
            className={cn("", localeStyle(post.author.name).localeClassName)}
          >
            {author.name.charAt(0)}
          </AvatarFallback>
        </Avatar>
        <div>
          <span
            className={cn(
              localeStyle(post.author.name).localeClassName,
              "text-sm font-medium ms-auto",
            )}
            dir={localeStyle(post.author.name).dir}
          >
            {author.name}
          </span>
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
