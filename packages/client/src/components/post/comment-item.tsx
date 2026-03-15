import { Comment } from "@contracts/shared/types/post-type";
import {
  Avatar,
  AvatarFallback,
  AvatarImage,
} from "@latoon/ui/components/avatar";
import { Button } from "@latoon/ui/components/button";

import { Heart, MessageCircle, MoreHorizontal, Reply } from "lucide-react";

import { useState } from "react";

interface CommentItemProps {
  comment: Comment;
  maxDepth?: number;
}

export const CommentItem = ({ comment }: CommentItemProps) => {
  const [liked, setLiked] = useState(false);

  return (
    <article id={comment._id} className="group flex gap-3 py-4">
      {/* Avatar */}
      <Avatar className="h-9 w-9">
        <AvatarImage src={comment.author.image} />
        <AvatarFallback>{comment.author.name[0]}</AvatarFallback>
      </Avatar>

      {/* Content */}
      <div className="flex flex-col flex-1 min-w-0">
        {/* Header */}
        <header className="flex items-center gap-2 text-sm">
          <span className="font-semibold">{comment.author.name}</span>

          <span className="text-muted-foreground text-xs">
            {comment.createdAt}
          </span>

          {/* Menu */}
          <Button variant="ghost" size="icon" className="ml-auto">
            <MoreHorizontal className="h-4 w-4" />
          </Button>
        </header>

        {/* Comment text */}
        <p className="text-sm leading-relaxed text-foreground mt-1">
          {comment.content}
        </p>

        {/* Actions */}
        <footer className="flex items-center gap-2 mt-2">
          <Button
            variant="ghost"
            size="icon-sm"
            className=""
            onClick={() => setLiked(!liked)}
          >
            <Heart className={`${liked ? "fill-primary text-primary" : ""}`} />
          </Button>

          <Button variant="ghost" size="icon-sm" className="">
            <Reply className="" />
          </Button>
        </footer>
      </div>
    </article>
  );
};

export default CommentItem;
