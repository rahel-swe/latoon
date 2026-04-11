"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { commentSchema } from "@contracts/shared/schemas/comment-schema";
import type {
  Comment,
  CommentFormType,
} from "@contracts/shared/types/comment-type";
import { Button } from "@latoon/ui/components/button";
import { Spinner } from "@latoon/ui/components/spinner";
import { toast } from "@latoon/ui/components/sonner";
import { FormProvider, useForm } from "react-hook-form";
import { useTranslations } from "next-intl";
import { useUpdateCommentMutation } from "@/src/queries/comments-query";
import LocaleAwareContentInput from "./lacale-aware-content-input";

interface CommentEditFormProps {
  comment: Comment;
  onCancel: (isEditing: boolean) => void;
  onSuccess: (isEditing: boolean) => void;
}

const CommentEditForm = ({
  comment,
  onCancel,
  onSuccess,
}: CommentEditFormProps) => {
  const tCommon = useTranslations("Common");
  const tPostComment = useTranslations("Feed.postComment");
  const { mutate, isPending } = useUpdateCommentMutation();
  const form = useForm<CommentFormType>({
    resolver: zodResolver(commentSchema),
    defaultValues: {
      content: comment.content,
      postId: comment.postId,
      parentId: comment.parentId,
    },
    mode: "onChange",
  });
  const {
    handleSubmit,
    formState: { isValid, isSubmitting, isDirty },
  } = form;

  const onSubmit = handleSubmit(({ content }) => {
    mutate(
      {
        id: comment._id,
        postId: comment.postId,
        parentId: comment.parentId,
        content,
      },
      {
        onSuccess() {
          toast.success(tPostComment("updateSuccess"));
          onSuccess(false);
        },
        onError() {
          toast.error(tPostComment("updateError"));
        },
      },
    );
  });

  return (
    <FormProvider {...form}>
      <div className="mt-2 rounded-xl bg-input/70 px-2 py-2">
        <LocaleAwareContentInput
          isSending={isSubmitting || isPending}
          placeholder={tPostComment("editPlaceholder")}
          className="text-sm py-2 scrollbar-none max-h-50 overflow-y-auto min-h-4 shadow-none .. rounded-4xl border-0 dark:bg-transparent focus-visible:border-0 focus-visible:ring-0"
        />

        <div className="mt-2 flex items-center justify-end gap-2">
          <Button
            type="button"
            size="sm"
            variant="ghost"
            className="cursor-pointer"
            onClick={() => onCancel(false)}
            disabled={isSubmitting || isPending}
          >
            {tCommon("cancel")}
          </Button>
          <Button
            type="submit"
            size="sm"
            className="cursor-pointer"
            onClick={onSubmit}
            disabled={!isValid || isSubmitting || isPending || !isDirty}
          >
            {tCommon("save")}
            {isPending ? <Spinner /> : null}
          </Button>
        </div>
      </div>
    </FormProvider>
  );
};

export default CommentEditForm;
