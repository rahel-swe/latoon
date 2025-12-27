'use client';

import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
} from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { authClient } from '@/lib/auth-client';
import { cn } from '@/lib/utils';
import {
  ArrowBigRightDash,
  BrushCleaning,
  Image,
  Map,
  MapPin,
  Trash2,
  Video,
} from 'lucide-react';
import { useEffect, useMemo, useRef, useState } from 'react';
import UserAvatar from '@/components/user-avatar';
import type { PostMedia, PostType } from 'shared';
import PostTypeBadge from './post-type-badge';

export default function PostComposer() {
  const [postType, setPostType] = useState<PostType>('lost');
  const [description, setDescription] = useState('');
  const [locationUrl, setLocationUrl] = useState('');
  const [images, setImages] = useState<PostMedia[]>([]);
  const [videos, setVideos] = useState<PostMedia[]>([]);

  useEffect(() => {
    return () => {
      [...images, ...videos].forEach((m) => URL.revokeObjectURL(m.url));
    };
  }, [images, videos]);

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

  const removeImage = (idx: number) => {
    setImages((prev) => {
      URL.revokeObjectURL(prev[idx].url);
      return prev.filter((_, i) => i !== idx);
    });
  };

  const removeVideo = (idx: number) => {
    setVideos((prev) => {
      URL.revokeObjectURL(prev[idx].url);
      return prev.filter((_, i) => i !== idx);
    });
  };

  const isLocationValid = useMemo(() => {
    if (!locationUrl) return false;
    try {
      const u = new URL(locationUrl);
      return (
        ['https:', 'http:'].includes(u.protocol) &&
        (u.hostname.includes('google') || u.hostname.includes('maps'))
      );
    } catch {
      return false;
    }
  }, [locationUrl]);

  const onSubmit = () => {
    const payload = {
      type: postType,
      description,
      locationUrl: isLocationValid ? locationUrl : null,
      images: images.map((i) => i.file),
      videos: videos.map((v) => v.file),
    };
    console.log('Submit Lost/Found Post', payload);
  };

  const onClear = () => {
    setPostType('lost');
    setDescription('');
    setLocationUrl('');
    setImages((prev) => {
      prev.forEach((m) => URL.revokeObjectURL(m.url));
      return [];
    });
    setVideos((prev) => {
      prev.forEach((m) => URL.revokeObjectURL(m.url));
      return [];
    });
  };
  const { data, isPending } = authClient.useSession();

  if (isPending) return <p>Loading...</p>;

  return (
    <Card className="w-full transition border-border/30">
      <CardHeader className="flex items-center justify-between gap-3">
        <div className="flex items-center gap-4">
          <UserAvatar user={data!.user} className="size-12" />
          <div className="grid gap-2">
            <p className="text-sm font-semibold">
              Khatibullah {data?.user.name}
            </p>
            <PostTypeBadge postType={postType} />
          </div>
        </div>

        <Select
          // value={postType}
          onValueChange={(v: PostType) => setPostType(v)}
        >
          <SelectTrigger className="">
            <SelectValue placeholder="Type" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="lost">Lost</SelectItem>
            <SelectItem value="found">Found</SelectItem>
            <SelectItem value="notice">Notice</SelectItem>
            <SelectItem value="help_request">Help Request</SelectItem>
            <SelectItem value="help_offer">Help Offer</SelectItem>
            <SelectItem value="emergency">Emergency</SelectItem>
            <SelectItem value="news">News</SelectItem>
          </SelectContent>
        </Select>
      </CardHeader>

      <CardContent className="space-y-6 px-6 flex-1">
        <Textarea
          placeholder="Describe the item, when and where..."
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          className="min-h-32 text-wrap wrap-break-word max-w-[88dvw] overflow-auto resize-none scroll-smooth scrollbar-hide"
        />

        <div>
          <div className="flex gap-3 flex-wrap">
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
              size="sm"
              onClick={() => imageInputRef.current?.click()}
            >
              <Image className="w-4 h-4 mr-2 text-blue-400" />
              Add Images
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={() => videoInputRef.current?.click()}
            >
              <Video className="w-4 h-4 mr-2 text-green-400" />
              Add Videos
            </Button>
          </div>

          {/* Image grid */}
          {images.length > 0 && (
            <div
              className={cn(
                'grid gap-2 mt-2',
                images.length > 1 ? 'grid-cols-2' : 'grid-cols-1'
              )}
            >
              {images.map((m, i) => (
                <div
                  key={i}
                  className="relative group rounded-lg overflow-hidden"
                >
                  <img src={m.url} className="w-full h-48 object-cover" />
                  <Button
                    size="icon"
                    variant="ghost"
                    onClick={() => removeImage(i)}
                    className="absolute top-1 right-1 rounded-full"
                  >
                    <Trash2 className="w-4 h-4 text-red-500" />
                  </Button>
                </div>
              ))}
            </div>
          )}

          {/* Video list (single column like Twitter) */}
          {videos.length > 0 && (
            <div className="mt-2 space-y-2">
              {videos.map((m, i) => (
                <div
                  key={i}
                  className="relative group rounded-lg overflow-hidden"
                >
                  <video
                    src={m.url}
                    controls
                    className="w-full rounded-lg bg-black max-h-[360px]"
                  />
                  <Button
                    size="icon"
                    variant="ghost"
                    onClick={() => removeVideo(i)}
                    className="absolute top-1 right-1"
                  >
                    <Trash2 className="w-4 h-4 text-red-500" />
                  </Button>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="flex gap-5 relative">
          <Input
            placeholder="Paste Google Maps link"
            value={locationUrl}
            onChange={(e) => setLocationUrl(e.target.value)}
            className={cn(
              'pl-10 text-sm ',
              !isLocationValid &&
                locationUrl &&
                'border-red-500 focus:ring-red-200'
            )}
          />
          <Map className="absolute size-5 top-2 left-3 opacity-50" />
          <Button
            className="hover:underline flex  cursor-pointer"
            variant={'secondary'}
            disabled={!isLocationValid}
          >
            <a
              href={locationUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2"
            >
              <MapPin className="w-4 h-4" /> View location
            </a>
          </Button>
        </div>
      </CardContent>

      <CardFooter className="flex justify-between items-center">
        <Button
          variant="outline"
          className="cursor-pointer"
          disabled={!description}
          onClick={onClear}
          size={'icon-lg'}
        >
          <BrushCleaning />
        </Button>
        <Button
          className="cursor-pointer"
          onClick={onSubmit}
          disabled={!description.trim()}
          size={'icon-lg'}
        >
          <ArrowBigRightDash />
        </Button>
      </CardFooter>
    </Card>
  );
}
