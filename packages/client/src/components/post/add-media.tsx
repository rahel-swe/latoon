'use client';

import { useFileDraftStore } from '@/src/store/file-draft-store';
import { ImageIcon, Video } from 'lucide-react';
import React, { useRef } from 'react';
import type { FileType } from '@contracts/shared/types/file-types';
import { optimizedAndPreview } from '@/src/lib/file/optimized-and-preview';
import { toast } from '@latoon/ui/components/sonner';
import { InputGroupButton } from '@latoon/ui/components/input-group';

const AddMedia = ({ isSubmitting: isSubmiting }: { isSubmitting: boolean }) => {
  const imageInputRef = useRef<HTMLInputElement | null>(null);
  const videoInputRef = useRef<HTMLInputElement | null>(null);

  const { addFiles: addMedia } = useFileDraftStore();

  const handleChange = async (
    e: React.ChangeEvent<HTMLInputElement>,
    type: FileType,
  ) => {
    const { previews } = await optimizedAndPreview(
      e.target.files,
      'post',
      type,
    );

    addMedia(previews);
    e.target.value = '';
  };

  return (
    <>
      <input
        ref={imageInputRef}
        type="file"
        accept="image/*"
        multiple
        hidden
        onChange={(e) => handleChange(e, 'image')}
      />
      <input
        ref={videoInputRef}
        type="file"
        accept="video/*"
        multiple
        hidden
        onChange={(e) => handleChange(e, 'video')}
      />
      <InputGroupButton
        variant="outline"
        size="icon-sm"
        onClick={() => imageInputRef.current?.click()}
        disabled={isSubmiting}
      >
        <ImageIcon />
      </InputGroupButton>
      <InputGroupButton
        variant="outline"
        size="icon-sm"
        onClick={() => {
          videoInputRef.current?.click();
          toast.info('Video not allowed yet!');
        }}
        disabled={isSubmiting}
      >
        <Video />
      </InputGroupButton>
    </>
  );
};

export default AddMedia;
