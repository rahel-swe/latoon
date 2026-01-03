import { Image, Video } from 'lucide-react';
import React, { useRef } from 'react';
import type { FileType } from 'shared';
import { Button } from '../ui/button';
import { previewFiles } from '@/helpers/file-preview';
import { usePostDraftStore } from '@/store/post-draft-store';
import { toast } from 'sonner';

const AddPostMedia = () => {
  const imageInputRef = useRef<HTMLInputElement | null>(null);
  const videoInputRef = useRef<HTMLInputElement | null>(null);

  const { addMedia } = usePostDraftStore();

  const handleChange = async (
    e: React.ChangeEvent<HTMLInputElement>,
    type: FileType
  ) => {
    const { previews } = previewFiles(e.target.files, type);
    addMedia(previews);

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
        onClick={() => toast.info('Video not allowed yet!')}
      >
        <Video className="text-green-400" />
      </Button>
    </div>
  );
};

export default AddPostMedia;
