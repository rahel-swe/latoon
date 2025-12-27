import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
} from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import UserAvatar from '@/components/user-avatar';
import { authClient } from '@/lib/auth-client';
import { cn } from '@/lib/utils';
import { ArrowBigRightDash, DollarSign, Map, MapPin } from 'lucide-react';
import { useMemo, useState } from 'react';
import { useParams } from 'react-router-dom';
import type { PostMedia, PostType } from 'shared';
import AddPostMedia from './add-post-media';
import PostMediaPreview from './post-media-preview';
import PostTypeBadge from './post-type-badge';

export default function PostComposer() {
  const [images, setImages] = useState<PostMedia[]>([]);
  const [videos, setVideos] = useState<PostMedia[]>([]);

  const [description, setDescription] = useState('');
  const [locationUrl, setLocationUrl] = useState('');
  const { type } = useParams<{ type: PostType }>();

  const { data, isPending } = authClient.useSession();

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
      type,
      description,
      locationUrl: isLocationValid ? locationUrl : null,
      // images: images.map((i) => i.file),
      // videos: videos.map((v) => v.file),
    };
    console.log('Submit Lost/Found Post', payload);
  };

  if (isPending) return <p>Loading...</p>;

  return (
    <Card className="w-full transition border-border/30">
      <CardHeader className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <UserAvatar user={data!.user} className="size-12" />
          <div className="grid gap-2">
            <p className="text-sm font-semibold">
              Khatibullah {data?.user.name}
            </p>
            <PostTypeBadge postType={type} />
          </div>
        </div>

        <Button
          className="cursor-pointer"
          onClick={onSubmit}
          disabled={!description.trim()}
          size={'icon-lg'}
        >
          <ArrowBigRightDash />
        </Button>
      </CardHeader>

      <CardContent className="grid gap-4 flex-1">
        <Textarea
          placeholder="Lost, found, urgent, or helpful — drop the details..."
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          className="text-wrap wrap-break-word max-w-[88dvw] overflow-auto resize-none scroll-smooth scrollbar-hide max-h-56 border-border/30 focus-visible:border-border/90 rounded-sm dark:bg-transparent focus-visible:ring-ring/0"
        />

        <AddPostMedia />

        <PostMediaPreview />

        <div className="flex items-start gap-4">
          <div className="relative">
            <Input
              placeholder="Compensation"
              type="number"
              className={'pl-7 max-w-32 placeholder:text-xs hide-number-icon'}
            />
            <DollarSign className="absolute size-4 top-2.5 left-2 text-yellow-500" />
          </div>

          <div className="relative">
            <Input
              placeholder="Paste Google Maps link"
              value={locationUrl}
              onChange={(e) => setLocationUrl(e.target.value)}
              aria-invalid={!isLocationValid && !!locationUrl}
              className={cn(
                'pl-7 text-sm placeholder:text-xs',
                !isLocationValid &&
                  locationUrl &&
                  'border-red-400 focus:ring-red-200'
              )}
            />
            <Map className="absolute size-4 top-2.5 left-2 text-emerald-300" />
            {!isLocationValid && locationUrl && (
              <p className="mt-1 text-[0.7rem] text-red-400">
                Please enter a valid Google Maps link
              </p>
            )}
          </div>

          <Button variant="secondary" asChild>
            <a
              href={locationUrl || 'https://maps.google.com'}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2"
            >
              <MapPin className="text-blue-200" /> Go To Map
            </a>
          </Button>
        </div>
      </CardContent>

      <CardFooter className="flex justify-between items-center"></CardFooter>
    </Card>
  );
}
