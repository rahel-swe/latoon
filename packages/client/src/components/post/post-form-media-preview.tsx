'use client';

import { cn } from '@latoon/ui/lib/utils';
import { X } from 'lucide-react';
import { Button } from '@latoon/ui/components/button';
import { useFileDraftStore } from '@/src/store/file-draft-store';
import { removeFilesFromSupabase } from '@/src/services/file/remove-file-service';
import type { AppFile } from '@contracts/shared/types/post-types';

const PostFormMediaPreview = ({ isSubmiting }: { isSubmiting: boolean }) => {
  const { files: media, removeFile: removeMedia } = useFileDraftStore();

  if (!media.length) return null;

  const images = media.filter((m) => m.type === 'image');
  const videos = media.filter((m) => m.type === 'video');

  const handleRemove = async (file: AppFile) => {
    URL.revokeObjectURL(file.url);
    removeMedia(file.key);
    if (!file.url.startsWith('blob'))
      await removeFilesFromSupabase('app_files', [file.key]);
  };

  return (
    <div className="grid gap-4">
      {/* Responsive Images */}
      {images.length > 0 && (
        <div
          className={cn(
            'grid gap-2',
            'grid-cols-1 sm:grid-cols-2 md:grid-cols-3',
          )}
        >
          {images.map((f) => (
            <div
              key={f.key}
              className="relative group rounded-lg overflow-hidden"
            >
              <img
                src={f.url}
                alt="uploaded preview"
                className="w-full h-48 object-cover rounded-lg"
              />
              <Button
                size="icon"
                variant="secondary"
                aria-label="Remove image"
                onClick={() => handleRemove(f)}
                className="absolute bg-secondary/70 top-2 right-2"
                disabled={isSubmiting}
              >
                <X />
              </Button>
            </div>
          ))}
        </div>
      )}

      {/* Responsive Videos */}
      {videos.length > 0 && (
        <div
          className={cn(
            'grid gap-3',
            'grid-cols-1 sm:grid-cols-2 md:grid-cols-3',
          )}
        >
          {videos.map((m) => (
            <div
              key={m.key}
              className="relative group rounded-lg overflow-hidden"
            >
              <video
                src={m.url}
                controls
                className="w-full aspect-video rounded-lg bg-black"
              />
              <Button
                size="icon"
                variant="secondary"
                aria-label="Remove video"
                onClick={() => handleRemove(m)}
                className="absolute bg-secondary/70 top-2 right-2"
              >
                <X />
              </Button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default PostFormMediaPreview;
