"use client";

import { authClient } from "@/src/lib/auth-client";
import { useResourceLikesQuery } from "@/src/queries/like-query";
import { usePostSavesQuery } from "@/src/queries/save-query";
import { CardFooter } from "@latoon/ui/components/card";
import { cn } from "@latoon/ui/lib/utils";
import PostCardFooterSkeleton from "../skeletons/post-card-footer-skeleton";
import CopyLinkButton from "./copy-link-button";
import LikesAvatars from "./likes-avatars";
import PostCommentButton from "./post-comment-button";
import PostLike from "./post-like";
import PostSave from "./post-save";
import { APP_LINK } from "@/src/lib/api-client";

interface PostFooterProps {
  postId: string;
  hasMedia: boolean;
}

const PostCardFooter = ({ postId, hasMedia }: PostFooterProps) => {
  const params = { resourceType: "post", resourceId: postId };
  const {
    data: likesResponse,
    isPending: likesPending,
    isFetching: likesFetching,
  } = useResourceLikesQuery(params);
  const { data: saveResponse } = usePostSavesQuery(params);

  const { data: userData, isPending: userDataPending } =
    authClient.useSession();

  if (userDataPending || likesPending)
    return <PostCardFooterSkeleton className={hasMedia ? "mt-2" : ""} />;

  const userId = userData?.user.id;

  return (
    <CardFooter
      className={cn("flex items-center justify-between", hasMedia && "mt-2")}
    >
      <div className="flex items-center border rounded-full px-2 py-0.5">
        <PostLike
          postId={postId}
          likesData={likesResponse?.data}
          userId={userId}
        />

        <PostCommentButton postId={postId} />
        <CopyLinkButton link={APP_LINK + `/feed/${postId}`} />
        <PostSave
          postId={postId}
          userId={userId}
          saveData={saveResponse?.data}
        />
      </div>

      <LikesAvatars
        isLikesPending={likesFetching}
        likes={likesResponse?.data}
      />
    </CardFooter>
  );
};

export default PostCardFooter;
