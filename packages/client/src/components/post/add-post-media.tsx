import React, { useRef, useState } from 'react';
import { Button } from '../ui/button';
import { DollarSign, Image, Video } from 'lucide-react';
import type { PostMedia } from 'shared';
import { Input } from '../ui/input';
import { cn } from '@/lib/utils';

const AddPostMedia = () => {
  const [images, setImages] = useState<PostMedia[]>([]);
  const [videos, setVideos] = useState<PostMedia[]>([]);

  const imageInputRef = useRef<HTMLInputElement | null>(null);
  const videoInputRef = useRef<HTMLInputElement | null>(null);

  const onAddImages = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!e.target.files) return;
    const next = Array.from(e.target.files).map((file) => ({
      file,
      url: URL.createObjectURL(file),
      type: 'image' as const,
    }));
    setImages((prev) => [...prev, ...next]);
    e.target.value = '';
  };

  const onAddVideos = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!e.target.files) return;
    const next = Array.from(e.target.files).map((file) => ({
      file,
      url: URL.createObjectURL(file),
      type: 'video' as const,
    }));
    setVideos((prev) => [...prev, ...next]);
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
