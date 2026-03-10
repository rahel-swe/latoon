"use client";

import { ImageRole } from "@/src/lib/file/optimize-image";
import { processMedia } from "@/src/lib/file/process-media";
import { AppFile } from "@contracts/shared/types/entities-type";
import { InputGroupButton } from "@latoon/ui/components/input-group";
import { toast } from "@latoon/ui/components/sonner";
import { ImageIcon } from "lucide-react";
import React, { useRef } from "react";

export type Context = "post" | "comment";

const maxFileSizeBytes = 6 * 1024 * 1024;

export type MediaPickerProps = {
  isSubmitting: boolean;
  imageRole?: ImageRole;
  onMediaChange: (media: AppFile[]) => void;
};

const MediaPicker = ({
  onMediaChange,
  isSubmitting,
  imageRole = "post",
}: MediaPickerProps) => {
  const inputRef = useRef<HTMLInputElement | null>(null);

  const handleChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;

    const { previews, rejected } = await processMedia(
      files,
      imageRole,
      maxFileSizeBytes,
    );

    if (rejected.length) {
      toast.error(`${rejected.length} file(s) exceed size limit`);
    }

    if (!rejected.length && !previews.length) {
      toast.error("No valid files selected");
      return;
    }

    onMediaChange(previews);

    e.target.value = "";
  };

  return (
    <>
      <input
        ref={inputRef}
        type="file"
        accept="image/*,video/*"
        multiple
        hidden
        onChange={handleChange}
      />

      <InputGroupButton
        variant="outline"
        size="icon-sm"
        onClick={() => inputRef.current?.click()}
        disabled={isSubmitting}
        aria-label="Add media"
      >
        <ImageIcon />
      </InputGroupButton>
    </>
  );
};

export default MediaPicker;
