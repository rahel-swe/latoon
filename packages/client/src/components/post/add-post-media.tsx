import { uploadAndPreviewFiles } from '@/utils/media-upload';
import { Image, Video } from 'lucide-react';
import React, { useRef } from 'react';
import type { MediaType } from 'shared';
import { Button } from '../ui/button';

const AddPostMedia = () => {
  const imageInputRef = useRef<HTMLInputElement | null>(null);
  const videoInputRef = useRef<HTMLInputElement | null>(null);

  const handleChange = async (
    e: React.ChangeEvent<HTMLInputElement>,
    type: MediaType
  ) => {
    await uploadAndPreviewFiles(e.target.files, type);
    e.target.value = '';
  };

  return (
    <div className="flex gap-3">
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
      >
        <Image className="text-blue-400" />
      </Button>
      <Button
        variant="outline"
        size="icon-lg"
        onClick={() => videoInputRef.current?.click()}
      >
        <Video className="text-green-400" />
      </Button>
    </div>
  );
};

export default AddPostMedia;
