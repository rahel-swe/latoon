"use client";

import { useCommentStore } from "@/src/store/comment-store";
import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import type { Comment } from "@contracts/shared/types/post-type";
import CommentForm from "../form/comment-form";
import { Separator } from "@latoon/ui/components/separator";
import { Badge } from "@latoon/ui/components/badge";

const CommentSection = ({
  comments = [],
  postId,
}: {
  comments: Comment[];
  postId: string;
}) => {
  const [visibleCount, setVisibleCount] = useState(5);
  const visibleComments = comments.slice(0, visibleCount);

  return (
    <div className="w-full flex flex-col items-center gap-2">
      <Separator className="" />
      <CommentForm />
      <div className="flex flex-col gap-2">
        {visibleComments.map((comment) => (
          <div key={comment._id} className="p-2 border rounded">
            <p className="text-sm font-medium">{comment.author.name}</p>
            <p className="text-xs text-muted">{comment.text}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default CommentSection;
