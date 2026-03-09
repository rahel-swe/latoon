"use client";

import { ImageRole } from "@/src/lib/file/optimize-image";
import { optimizedAndPreview } from "@/src/lib/file/optimized-and-preview";
import { AppFile } from "@contracts/shared/types/entities-type";
import { InputGroupButton } from "@latoon/ui/components/input-group";
import { toast } from "@latoon/ui/components/sonner";
import { ImageIcon } from "lucide-react";
import React, { useRef } from "react";

export type Context = "post" | "comment";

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
    if (!files || files.length === 0) return;

    try {
      const { previews } = await optimizedAndPreview(files, imageRole);

      if (!previews?.length) {
        toast.error("No valid files selected.");
        return;
      }

      onMediaChange(previews);
    } catch (err) {
      console.error(err);
      toast.error("Failed to process media.");
    } finally {
      e.target.value = "";
    }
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
