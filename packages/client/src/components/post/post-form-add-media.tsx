'use client';

import { useFileDraftStore } from '@/src/store/file-draft-store';
import { Image, Video } from 'lucide-react';
import React, { useRef } from 'react';
import type { FileType } from '@contracts/shared/types/post-types';
import { Button } from '@latoon/ui/components/button';
import { optimizedAndPreview } from '@/src/lib/file/optimized-and-preview';
import { toast } from '@latoon/ui/components/sonner';

const PostFormAddMedia = ({ isSubmiting }: { isSubmiting: boolean }) => {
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
    <div className="flex gap-3 w-min">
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
      <Button
        variant="outline"
        size="icon-lg"
        onClick={() => imageInputRef.current?.click()}
        disabled={isSubmiting}
      >
        <Image className="text-blue-400" />
      </Button>
      <Button
        variant="outline"
        size="icon-lg"
        onClick={() => toast.info('Video not allowed yet!')}
        disabled={isSubmiting}
      >
        <Video className="text-green-400" />
      </Button>
    </div>
  );
};

export default PostFormAddMedia;
