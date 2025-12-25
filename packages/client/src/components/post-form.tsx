'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import {
  Card,
  CardHeader,
  CardContent,
  CardFooter,
} from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
} from '@/components/ui/select';
import { ImageIcon, Video, Trash2, Send, MapPin } from 'lucide-react';
import { cn } from '@/lib/utils';

type MediaItem = {
  file: File;
  url: string;
  type: 'image' | 'video';
};

export default function LostFoundComposer() {
  const [postType, setPostType] = useState<'lost' | 'found'>('lost');
  const [description, setDescription] = useState('');
  const [locationUrl, setLocationUrl] = useState('');
  const [images, setImages] = useState<MediaItem[]>([]);
  const [videos, setVideos] = useState<MediaItem[]>([]);

  const imageRef = useRef<HTMLInputElement>(null);
  const videoRef = useRef<HTMLInputElement>(null);

  const isLocationValid = useMemo(() => {
    try {
      if (!locationUrl) return false;
      const u = new URL(locationUrl);
      return u.hostname.includes('google') || u.hostname.includes('maps');
    } catch {
      return false;
    }
  }, [locationUrl]);

  const addMedia = (files: FileList | null, type: 'image' | 'video') => {
    if (!files) return;
    const next = Array.from(files).map((file) => ({
      file,
      url: URL.createObjectURL(file),
      type,
    }));
    type === 'image'
      ? setImages((p) => [...p, ...next])
      : setVideos((p) => [...p, ...next]);
  };

  const onSubmit = () => {
    console.log({
      postType,
      description,
      locationUrl,
      images,
      videos,
    });
  };

  return (
    <div className="space-y-6 max-w-xl mx-auto">
      {/* Composer */}
      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <Select value={postType} onValueChange={(v) => setPostType(v as any)}>
            <SelectTrigger className="w-32">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="lost">Lost</SelectItem>
              <SelectItem value="found">Found</SelectItem>
            </SelectContent>
          </Select>

          {isLocationValid && (
            <Badge variant="secondary">
              <MapPin className="w-3 h-3 mr-1" />
              Location added
            </Badge>
          )}
        </CardHeader>

        <CardContent className="space-y-4">
          <Textarea
            placeholder="What happened? Be specific 👀"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            className="min-h-[120px] resize-none"
          />

          <Input
            placeholder="Paste Google Maps link (optional)"
            value={locationUrl}
            onChange={(e) => setLocationUrl(e.target.value)}
            className={cn(
              locationUrl && !isLocationValid && 'border-destructive'
            )}
          />

          {/* Media previews */}
          {(images.length > 0 || videos.length > 0) && (
            <div className="grid grid-cols-2 gap-2">
              {images.map((m, i) => (
                <div key={i} className="relative group">
                  <img
                    src={m.url}
                    className="h-32 w-full object-cover rounded"
                  />
                  <Trash2
                    onClick={() =>
                      setImages((p) => p.filter((_, x) => x !== i))
                    }
                    className="absolute top-2 right-2 w-4 h-4 text-red-500 opacity-0 group-hover:opacity-100 cursor-pointer"
                  />
                </div>
              ))}
              {videos.map((m, i) => (
                <video
                  key={i}
                  src={m.url}
                  controls
                  className="h-32 w-full rounded bg-black"
                />
              ))}
            </div>
          )}
        </CardContent>

        <CardFooter className="flex justify-between">
          <div className="flex gap-2">
            <input
              ref={imageRef}
              hidden
              type="file"
              multiple
              accept="image/*"
              onChange={(e) => addMedia(e.target.files, 'image')}
            />
            <input
              ref={videoRef}
              hidden
              type="file"
              multiple
              accept="video/*"
              onChange={(e) => addMedia(e.target.files, 'video')}
            />
            <Button
              variant="ghost"
              size="sm"
              onClick={() => imageRef.current?.click()}
            >
              <ImageIcon className="w-4 h-4 mr-1" />
              Photo
            </Button>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => videoRef.current?.click()}
            >
              <Video className="w-4 h-4 mr-1" />
              Video
            </Button>
          </div>

          <Button onClick={onSubmit} disabled={!description.trim()}>
            <Send className="w-4 h-4 mr-1" />
            Post
          </Button>
        </CardFooter>
      </Card>

      {/* Live Preview */}
      <PostPreview
        type={postType}
        description={description}
        images={images}
        videos={videos}
        locationUrl={isLocationValid ? locationUrl : null}
      />
    </div>
  );
}

function PostPreview({ type, description, images, videos, locationUrl }: any) {
  if (!description && images.length === 0 && videos.length === 0) return null;

  return (
    <Card className="opacity-80">
      <CardHeader className="text-sm font-medium">
        {type === 'lost' ? 'Lost item' : 'Found item'}
      </CardHeader>

      <CardContent className="space-y-3">
        <p className="text-sm whitespace-pre-wrap">
          {description || 'Your post preview will appear here…'}
        </p>

        {locationUrl && (
          <a
            href={locationUrl}
            target="_blank"
            className="text-xs text-blue-600 flex items-center gap-1"
          >
            <MapPin className="w-3 h-3" />
            View location
          </a>
        )}

        <div className="grid grid-cols-2 gap-2">
          {images.map((m: any, i: number) => (
            <img
              key={i}
              src={m.url}
              className="h-28 w-full object-cover rounded"
            />
          ))}
          {videos.map((m: any, i: number) => (
            <video
              key={i}
              src={m.url}
              className="h-28 w-full rounded bg-black"
            />
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
