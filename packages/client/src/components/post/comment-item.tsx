import { Comment } from "@contracts/shared/types/post-type";
import { Button } from "@latoon/ui/components/button";

import { Pencil, Reply, Trash } from "lucide-react";

import { useLocaleDateFormatter } from "@/src/hooks/locale/use-locale-date-formatter";
import { authClient } from "@/src/lib/auth-client";
import { useDeleteCommentMutation } from "@/src/queries/comments-query";
import { useResourceLikesQuery } from "@/src/queries/likes-query";
import { toast } from "@latoon/ui/components/sonner";
import { useTranslations } from "next-intl";
import CustomAvatar from "../custom-avatar";
import LocaleStyledUserName from "../local-styled-username";
import ResourceLikeButton from "./resource-like-button";
import TextContent from "./text-content";

interface CommentItemProps {
  comment: Comment;
  postId: string;
  maxDepth?: number;
}

export const CommentItem = ({ comment, postId }: CommentItemProps) => {
  const tCommon = useTranslations("Common");
  const { data: userData, isPending: userDataPending } =
    authClient.useSession();
  const { isPending: likesDataPending, data: likesResponse } =
    useResourceLikesQuery({ resourceId: comment._id, resourceType: "comment" });
  const { fullDateTime } = useLocaleDateFormatter(comment.createdAt);
  const { mutate: deleteComment } = useDeleteCommentMutation(postId);

  return (
    <article id={comment._id} className="group flex gap-3 px-4 py-2">
      {/* Content */}
      <div className="flex flex-col flex-1">
        <header className="flex items-center justify-between text-sm">
          <div className="flex items-center gap-x-2">
            <CustomAvatar
              imageUrl={comment.author.image}
              userName={comment.author.name}
            />
            {/* Header */}
            <LocaleStyledUserName
              userName={comment.author.name}
              className="text-xs"
            />
          </div>

          <span className="text-muted-foreground text-xs">{fullDateTime}</span>
        </header>

        {/* Comment text */}
        <TextContent text={comment.content} className="mt-2 text-[0.77rem]" />

        {/* Actions */}
        {likesDataPending || userDataPending ? (
          <p>Pending...</p>
        ) : (
          <footer className="flex items-center justify-between gap-2 mt-2">
            <div className="flex items-center">
              <ResourceLikeButton
                resourceId={comment._id}
                resourceType="comment"
                likesEngage={likesResponse?.data}
                userId={userData?.user.id}
                className="hover:bg-transparent"
                iconClassName="size-4.5"
              />

              <Button
                variant="secondary"
                size="xs"
                className=" text-xs font-thin text-muted-foreground cursor-pointer w-18 h-6"
                onClick={() => toast.info(tCommon("toast.comingSoon"))}
              >
                <Reply className="" />
                {tCommon("reply")}
              </Button>
            </div>
            {userData?.user.id === comment.author._id && (
              <div className="flex items-center gap-x-4">
                <Button
                  variant={"secondary"}
                  size="icon-sm"
                  className="text-xs font-thin text-muted-foreground cursor-pointer"
                  onClick={() => toast.info(tCommon("toast.comingSoon"))}
                >
                  <Pencil />
                </Button>
                <Button
                  variant={"secondary"}
                  size="icon-sm"
                  className="text-xs font-thin text-muted-foreground cursor-pointer"
                  onClick={() => deleteComment(comment._id)}
                >
                  <Trash />
                </Button>
              </div>
            )}
          </footer>
        )}
      </div>
    </article>
  );
};

export default CommentItem;
