"use client";

import { PostFormType } from "@contracts/shared/types/post-type";
import { Button } from "@latoon/ui/components/button";
import { Spinner } from "@latoon/ui/components/spinner";
import { cn } from "@latoon/ui/lib/utils";
import { useTranslations } from "next-intl";
import { FormProvider, useFieldArray, UseFormReturn } from "react-hook-form";
import MediaPreviewList from "./media-preview-list";
import ContentInput from "./content-input";
import PostFormFooter from "./post-form-footer";
import { toast } from "@latoon/ui/components/sonner";
import { useEffect } from "react";

type PostFormProps = {
  form: UseFormReturn<PostFormType>;
  commitPostChanges: () => Promise<void>;
  onSetFileKeysToRemove?: (key: string) => void;
  toastMessage?: string;
  isUploading: boolean;
  isCreating?: boolean;
  isUpdating?: boolean;
};

const PostForm = ({
  form,
  commitPostChanges,
  onSetFileKeysToRemove,
  toastMessage,
  isCreating,
  isUploading = false,
  isUpdating = false,
}: PostFormProps) => {
  const tCreate = useTranslations("Create");

  const {
    watch,
    control,
    formState: { isDirty, isValid },
  } = form;
  const { prepend, fields, remove } = useFieldArray<PostFormType>({
    name: "media",
    control,
  });

  // After success or fail the provided toast message
  useEffect(() => {
    if (toastMessage) toast.info(toastMessage, { duration: 3000 });
  }, [toastMessage]);

  const isSubmitting = isUploading || isCreating || isUpdating;

  return (
    <FormProvider {...form}>
      <div
        className={cn(
          "overflow-y-auto flex-1 app-scrollbar-style scrollbar-w-1 scrollbar-track-rounded-full",
        )}
      >
        <ContentInput
          className="shadow-none"
          isSending={isSubmitting}
          placeholder={tCreate("PostForm.placeholder")}
        />

        <MediaPreviewList
          isSubmitting={isSubmitting}
          mediaFiles={fields}
          onRemove={(index, key) => {
            remove(index);
            if (key) onSetFileKeysToRemove?.(key);
          }}
        />
      </div>

      <Button
        className="absolute top-4 inset-e-4"
        disabled={!isValid || isSubmitting || !isDirty}
        onClick={commitPostChanges}
      >
        {tCreate("submitButton.post")}
        {isSubmitting && <Spinner strokeWidth={3} />}
      </Button>

      <PostFormFooter
        isSubmitting={isSubmitting}
        onMediaChange={prepend}
        contentLength={watch("content")?.length ?? 0}
        isEvent={watch("event")}
      />
    </FormProvider>
  );
};
export default PostForm;
