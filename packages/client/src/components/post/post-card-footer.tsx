"use client";

import { usePostFooterQuery } from "@/src/hooks/use-post-footer-query";
import { CardFooter } from "@latoon/ui/components/card";
import { cn } from "@latoon/ui/lib/utils";
import PostCardFooterSkeleton from "../skeletons/post-card-footer-skeleton";
import LikesAvatars from "./likes-avatars";
import PostCommentButton from "./post-comment-button";
import ResourceLikeButton from "./resource-like-button";
import ResourceSaveButton from "./resource-save-button";
import PostShareButton from "./post-share-button";

interface PostCardFooterProps {
  postId: string;
  hasMedia: boolean;
}

const PostCardFooter = ({ postId, hasMedia }: PostCardFooterProps) => {
  const { isPending, likesData, likesEngage, savesEngage, commentsEngage } =
    usePostFooterQuery({
      resourceParams: { resourceId: postId, resourceType: "post" },
      postId,
    });

  if (isPending)
    return <PostCardFooterSkeleton className={hasMedia ? "mt-2" : ""} />;

  return (
    <CardFooter
      className={cn("flex items-center justify-between", hasMedia && "mt-2")}
    >
      <div className="flex items-center border rounded-full px-2 py-0.5">
        <ResourceLikeButton
          resourceId={postId}
          resourceType="post"
          likesEngage={likesEngage!.data}
        />
        <PostCommentButton postId={postId} commentEngage={commentsEngage} />
        <PostShareButton postId={postId} />
        <ResourceSaveButton
          resourceId={postId}
          resourceType={"post"}
          savesEngage={savesEngage!.data}
        />
      </div>

      <LikesAvatars isLikesPending={isPending} likes={likesData} />
    </CardFooter>
  );
};

export default PostCardFooter;
