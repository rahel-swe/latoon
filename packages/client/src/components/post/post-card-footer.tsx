"use client";

import { authClient } from "@/src/lib/auth-client";
import { usePostLikesQuery } from "@/src/queries/like-query";
import { useCommentStore } from "@/src/store/comment-store";
import { Button } from "@latoon/ui/components/button";
import { CardFooter } from "@latoon/ui/components/card";
import { cn } from "@latoon/ui/lib/utils";
import { MessageCircle, RotateCcw } from "lucide-react";
import PostCardFooterSkeleton from "../skeletons/post-card-footer-skeleton";
import LikesAvatars from "./likes-avatars";
import PostLike from "./post-like";
import PostSave from "./post-save";
import { usePostSavesQuery } from "@/src/queries/save-query";
import CopyLinkButton from "./copy-link-button";

interface PostFooterProps {
  postId: string;
  hasMedia: boolean;
}

const PostCardFooter = ({ postId, hasMedia }: PostFooterProps) => {
  const { setOpen, setTargetPostId } = useCommentStore();

  const {
    data: likesResponse,
    isPending: likesPending,
    isFetching: likesFetching,
    refetch,
  } = usePostLikesQuery(postId);
  const { data: saveResponse } = usePostSavesQuery(postId);

  const { data: userData, isPending: userDataPending } =
    authClient.useSession();

  if (userDataPending || likesPending)
    return <PostCardFooterSkeleton className={hasMedia ? "mt-2" : ""} />;

  // if (!likesResponse || !saveResponse) {
  //   return (
  //     <Button
  //       className="mx-auto cursor-pointer"
  //       size={"icon"}
  //       onClick={() => refetch()}
  //     >
  //       <RotateCcw />
  //     </Button>
  //   );
  // }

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

        <Button
          variant="ghost"
          size="icon"
          aria-label="Comment on post"
          onClick={() => {
            setTargetPostId(postId);
            setOpen(true);
          }}
        >
          <MessageCircle className="size-4.5" />
        </Button>
        <CopyLinkButton endpoint={`/feed/post/${postId}`} />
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
      {/* <CommentSection comments={[]} postId={_id} /> */}
    </CardFooter>
  );
};

export default PostCardFooter;
