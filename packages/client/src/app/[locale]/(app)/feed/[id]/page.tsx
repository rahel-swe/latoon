"use client";

import PageNavigationHeader from "@/src/components/page-navigation-header";
import CommentsList from "@/src/components/post/comment-thread";
import PostCard from "@/src/components/post/post-card";
import PostCardSkeleton from "@/src/components/skeletons/post-card-skeleton";
import { usePostByIdQuery } from "@/src/queries/posts-query";
import { cn } from "@latoon/ui/lib/utils";
import { useParams } from "next/navigation";

const PostDetailsPage = () => {
  const { id } = useParams<{ id: string }>();

  const { data, isPending, error } = usePostByIdQuery(id as string);

  if (isPending) return <PostCardSkeleton className="sm:pt-2" />;

  if (error)
    return (
      <p className="text-center text-red-400 py-4 text-lg">{error?.message}</p>
    );

  const postData = data.data;

  return (
    <div
      className={cn(
        "sm:h-full sm:min-h-0 sm:overflow-y-auto sm:col-span-3 app-scrollbar-style scrollbar-w-0 md:scrollbar-w-2 pb-2.5 sm:pt-2.5 sm:px-2",
      )}
    >
      <PageNavigationHeader title="Post Details" />
      <PostCard post={postData} />
      <CommentsList postId={id} />
    </div>
  );
};

export default PostDetailsPage;
