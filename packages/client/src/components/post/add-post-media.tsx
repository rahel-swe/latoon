import { usePostDraftStore } from '@/store/post-draft-store';
import { Image, Video } from 'lucide-react';
import React, { useRef } from 'react';
import { Button } from '../ui/button';
import type { PostMedia } from 'shared';
import { supabaseClinet } from '@/lib/supabase-client';

const AddPostMedia = () => {
  const imageInputRef = useRef<HTMLInputElement | null>(null);
  const videoInputRef = useRef<HTMLInputElement | null>(null);

  const addMedia = usePostDraftStore((s) => s.addMedia);

  const onAddImages = async (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!e.target.files) return;

    const next: PostMedia[] = Array.from(e.target.files).map((file) => ({
      url: URL.createObjectURL(file), // replade with cloudfron url
      key: crypto.randomUUID(), // replace with s3 key
      type: 'image',
    }));
    addMedia(next);
    const { data, error } = await supabaseClinet.storage
      .from('Rahel Bucket')
      .upload(e.target.files[0].name, e.target.files[0]);

    const { data: publicUrl } = supabaseClinet.storage
      .from('Rahel Bucket')
      .getPublicUrl(e.target.files[0].name);

    console.log('data:', data, 'publicUrl:', publicUrl, 'error:', error);

    e.target.value = '';
  };

  const onAddVideos = async (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!e.target.files) return;
    const next: PostMedia[] = Array.from(e.target.files).map((file) => ({
      url: URL.createObjectURL(file),
      key: crypto.randomUUID(),
      type: 'video',
    }));
    addMedia(next);

    const { data, error } = await supabaseClinet.storage
      .from('Rahel Bucket')
      .upload(e.target.files[0].name, e.target.files[0]);

    const { data: publicUrl } = supabaseClinet.storage
      .from('Rahel Bucket')
      .getPublicUrl(e.target.files[0].name);

    console.log('data:', data, 'publicUrl:', publicUrl, 'error:', error);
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
