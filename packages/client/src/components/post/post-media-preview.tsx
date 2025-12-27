import { cn } from '@/lib/utils';
import { Trash2 } from 'lucide-react';
import { useEffect, useState } from 'react';
import type { PostMedia } from 'shared';
import { Button } from '../ui/button';

const PostMediaPreview = () => {
  const [images, setImages] = useState<PostMedia[]>([]);
  const [videos, setVideos] = useState<PostMedia[]>([]);

  useEffect(() => {
    return () => {
      [...images, ...videos].forEach((m) => URL.revokeObjectURL(m.url));
    };
  }, [images, videos]);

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

  return (
    <div className="grid gap-2">
      {/* Image grid */}
      {images.length > 0 && (
        <div
          className={cn(
            'grid gap-2',
            images.length > 1 ? 'grid-cols-2' : 'grid-cols-1'
          )}
        >
          {images.map((m, i) => (
            <div key={i} className="relative group rounded-lg overflow-hidden">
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
            <div key={i} className="relative group rounded-lg overflow-hidden">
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
  );
};

export default PostMediaPreview;
