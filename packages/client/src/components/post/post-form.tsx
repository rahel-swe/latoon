"use client";

import { PostFormType } from "@contracts/shared/types/post-type";
import { toast } from "@latoon/ui/components/sonner";
import { cn } from "@latoon/ui/lib/utils";
import { useTranslations } from "next-intl";
import { useEffect } from "react";
import { FormProvider, useFieldArray, UseFormReturn } from "react-hook-form";
import LocaleAwareContentInput from "../form/lacale-aware-content-input";
import MediaPreviewList from "./media-preview-list";
import PostFormFooter from "./post-form-footer";

type PostFormProps = {
  form: UseFormReturn<PostFormType>;
  onSetFileKeysToRemove?: (key: string) => void;
  toastMessage?: string;
  isUploading: boolean;
  isCreating?: boolean;
  isUpdating?: boolean;
};

const PostForm = ({
  form,
  onSetFileKeysToRemove,
  toastMessage,
  isCreating,
  isUploading = false,
  isUpdating = false,
}: PostFormProps) => {
  const tCreate = useTranslations("Create");

  const { watch, control } = form;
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
        <LocaleAwareContentInput
          className="shadow-none rounded-4xl border-0 py-3 dark:bg-transparent focus-visible:border-0 focus-visible:ring-0"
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
