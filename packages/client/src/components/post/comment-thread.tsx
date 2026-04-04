'use client';

import { useInfiniteCommentsQuery } from "@/src/queries/comments-query";
import CommentForm from "../form/comment-form";
import CommentItem from "./comment-item";

export interface CommentsListProps {
  maxDepth?: number;
  postId: string;
}

const CommentsList = ({ postId, maxDepth = 5 }: CommentsListProps) => {
  const { data, isPending } = useInfiniteCommentsQuery(postId);

  if (isPending) {
    return <p className="text-sm text-muted-foreground">Loading comments...</p>;
  }

  const comments = data?.pages.flatMap((p) => p.data) ?? [];

  return (
    <section className="w-full max-w-2xl mx-auto space-y-6 mb-12 sm:mb-0">
      {/* Comment form */}
      <CommentForm postId={postId} />

      {/* Comments */}
      <div className="divide-y divide-border">
        {comments.map((comment) => (
          <CommentItem
            key={comment._id}
            comment={comment}
            postId={postId}
            maxDepth={maxDepth}
          />
        ))}
      </div>
    </section>
  );
};

export default CommentsList;
