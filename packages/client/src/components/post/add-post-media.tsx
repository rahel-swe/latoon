import { usePostDraftStore } from '@/store/post-draft-store';
import { Image, Video } from 'lucide-react';
import React, { useRef } from 'react';
import { Button } from '../ui/button';
import type { PostMedia } from 'shared';

const AddPostMedia = () => {
  const imageInputRef = useRef<HTMLInputElement | null>(null);
  const videoInputRef = useRef<HTMLInputElement | null>(null);

  const addMedia = usePostDraftStore((s) => s.addMedia);

  const onAddImages = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!e.target.files) return;

    const next: PostMedia[] = Array.from(e.target.files).map((file) => ({
      url: URL.createObjectURL(file), // replade with cloudfron url
      key: crypto.randomUUID(), // replace with s3 key
      type: 'image',
    }));
    addMedia(next);
    e.target.value = '';
  };

  const onAddVideos = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!e.target.files) return;
    const next: PostMedia[] = Array.from(e.target.files).map((file) => ({
      url: URL.createObjectURL(file),
      key: crypto.randomUUID(),
      type: 'video',
    }));
    addMedia(next);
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
        onChange={onAddImages}
      />
      <input
        ref={videoInputRef}
        type="file"
        accept="video/*"
        multiple
        hidden
        onChange={onAddVideos}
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
