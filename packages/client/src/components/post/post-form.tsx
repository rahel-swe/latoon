"use client";

import { PostFormType } from "@contracts/shared/types/post-type";
import { Button } from "@latoon/ui/components/button";
import { Spinner } from "@latoon/ui/components/spinner";
import { cn } from "@latoon/ui/lib/utils";
import { useTranslations } from "next-intl";
import { FormProvider, useFieldArray, UseFormReturn } from "react-hook-form";
import MediaPreviewList from "./media-preview-list";
import PostFormContent from "./post-form-content";
import PostFormFooter from "./post-form-footer";

const PostForm = ({
  form,
  commitPostChanges,
  onSetFileKeysToRemove,
  isCreating,
  isUploading = false,
  isUpdating = false,
}: {
  form: UseFormReturn<PostFormType>;
  commitPostChanges: () => Promise<void>;
  onSetFileKeysToRemove?: (key: string) => void;
  isUploading: boolean;
  isCreating?: boolean;
  isUpdating?: boolean;
}) => {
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

  const isSubmitting = isUploading || isCreating || isUpdating;

  return (
    <FormProvider {...form}>
      <div
        className={cn(
          "min-h-[calc(100dvh-4.5rem)] sm:min-h-[calc(100dvh-8.9rem)]",
        )}
      >
        <div
          className={cn(
            "max-h-[calc(100dvh-10.5rem)] sm:max-h-[calc(100dvh-15rem)]",
            "overflow-x-auto app-scrollbar-style scrollbar-w-1 scrollbar-track-rounded-full",
          )}
        >
          <PostFormContent
            isSubmitting={isSubmitting}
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
        />
      </div>
    </FormProvider>
  );
};
export default PostForm;
