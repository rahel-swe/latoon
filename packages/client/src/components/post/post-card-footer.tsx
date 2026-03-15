"use client";

import { usePostFooterQuery } from "@/src/hooks/use-post-footer-query";
import { CardFooter } from "@latoon/ui/components/card";
import { cn } from "@latoon/ui/lib/utils";
import PostCardFooterSkeleton from "../skeletons/post-card-footer-skeleton";
import LikesAvatars from "./likes-avatars";
import PostCommentButton from "./post-comment-button";
import ResourceLikeButton from "./resource-like-button";
import PostSave from "./post-save";
import PostShareButton from "./post-share-button";

interface PostCardFooterProps {
  postId: string;
  hasMedia: boolean;
}

const PostCardFooter = ({ postId, hasMedia }: PostCardFooterProps) => {
  const { isPending, userData, likesData, savesData, likesFetching } =
    usePostFooterQuery({ resourceId: postId, resourceType: "post" });

  if (isPending)
    return <PostCardFooterSkeleton className={hasMedia ? "mt-2" : ""} />;

  const userId = userData?.user.id;

  return (
    <CardFooter
      className={cn("flex items-center justify-between", hasMedia && "mt-2")}
    >
      <div className="flex items-center border rounded-full px-2 py-0.5">
        <ResourceLikeButton
          resourceId={postId}
          resourceType="post"
          likesData={likesData}
          userId={userId}
        />

        <PostCommentButton postId={postId} />
        <PostShareButton postId={postId} />
        <PostSave postId={postId} userId={userId} saveData={savesData} />
      </div>

      <LikesAvatars isLikesPending={likesFetching} likes={likesData} />
    </CardFooter>
  );
};

export default PostCardFooter;
