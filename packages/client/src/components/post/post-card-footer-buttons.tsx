import PostCardFooterButtonsSkeleton from "../skeletons/post-card-footer-buttons-skeleton";
import PostCommentButton from "./post-comment-button";
import PostShareButton from "./post-share-button";
import ResourceLikeButton from "./resource-like-button";
import ResourceSaveButton from "./resource-save-button";
import {
  ResourceParams,
  usePostFooterSummaryQuery,
} from "@/src/hooks/use-post-footer-summary-query";

type PostCardFooterButtonsProps = {
  resourceParams: ResourceParams;
  postId: string;
  hasMedia: boolean;
};

const PostCardFooterButtons = ({
  resourceParams,
  postId,
  hasMedia,
}: PostCardFooterButtonsProps) => {
  const { isPending, likesSummary, savesSummary, commentsSummary } =
    usePostFooterSummaryQuery({
      resourceParams,
      postId,
    });

  if (isPending)
    return <PostCardFooterButtonsSkeleton className={hasMedia ? "mt-2" : ""} />;

  return (
    <div className="flex items-center border rounded-full px-2 py-0.5">
      <ResourceLikeButton
        resourceId={postId}
        resourceType="post"
        likesSummary={likesSummary!.data}
      />
      <PostCommentButton postId={postId} commentSummary={commentsSummary} />
      <PostShareButton postId={postId} />
      <ResourceSaveButton
        resourceId={postId}
        resourceType={"post"}
        savesSummary={savesSummary!.data}
      />
    </div>
  );
};

export default PostCardFooterButtons;
