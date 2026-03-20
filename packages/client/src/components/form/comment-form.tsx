import { Button } from "@latoon/ui/components/button";
import UserAvatar from "../user-avatar";
import ContentInput from "../post/content-input";
import { FormProvider, useForm } from "react-hook-form";
import { cn } from "@latoon/ui/lib/utils";
import { zodResolver } from "@hookform/resolvers/zod";
import { commentSchema } from "@contracts/shared/schemas/comment-schema";
import { useTranslations } from "next-intl";
import { useCreateCommentMutation } from "@/src/queries/comments-query";
import { Spinner } from "@latoon/ui/components/spinner";
import { CommentFormType } from "@contracts/shared/types/post-type";
import { toast } from "@latoon/ui/components/sonner";

const CommentForm = ({ postId }: { postId: string }) => {
  const tCommon = useTranslations("Common");
  const tPostComment = useTranslations("Feed.postComment");
  const { mutate, isPending: isCreating } = useCreateCommentMutation();

  const form = useForm({
    resolver: zodResolver(commentSchema),
    defaultValues: {
      content: "",
      postId,
    },
    mode: "onChange",
  });
  const {
    handleSubmit,
    reset,
    formState: { isValid, isSubmitting },
  } = form;

  const onSend = async ({ content, postId }: CommentFormType) => {
    mutate(
      { content, postId },
      {
        onSuccess() {
          toast.success("Your comment was added!");
          reset();
        },
      },
    );
  };

  return (
    <FormProvider {...form}>
      <div
        className={cn(
          "bg-input dark:bg-input backdrop-blur-3xl rounded-lg",
          "w-[calc(100%-1rem)] flex items-center fixed px-1.5 bottom-0 z-40 mb-2  -translate-x-1/2 inset-e-1/2 ltr:inset-s-1/2",
          "sm:static sm:inset-x-auto sm:translate-x-0 sm:mx-auto sm:w-[80%] sm:rounded-xl sm:mt-2",
        )}
      >
        <UserAvatar className="size-8 self-start mt-[0.4rem]" />
        <ContentInput
          isSubmitting={isSubmitting}
          placeholder={tPostComment("contentPlaceholder")}
          className="text-sm rounded-none py-3 wrap-break-word scrollbar-none whitespace-pre-wrap ps-1 pe-0 min-h-7 max-h-50 overflow-y-auto"
        />
        <Button
          size={"sm"}
          type="submit"
          onClick={handleSubmit(onSend)}
          variant={"secondary"}
          className={cn(
            "dark:bg-background/90 dark:hover:bg-background/50 cursor-pointer self-end mb-1.5 rounded-sm",
          )}
          disabled={!isValid || isSubmitting}
        >
          {tCommon("send")}
          {isCreating && <Spinner />}
        </Button>
      </div>
    </FormProvider>
  );
};

export default CommentForm;
