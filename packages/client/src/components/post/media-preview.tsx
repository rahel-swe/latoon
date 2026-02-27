'use client';

import { X } from 'lucide-react';
import { Button } from '@latoon/ui/components/button';
import { useFileDraftStore } from '@/src/store/file-draft-store';
import { removeFilesFromSupabase } from '@/src/services/file/remove-file-service';
import type { AppFile } from '@contracts/shared/types/file-types';
import { cn } from '@latoon/ui/lib/utils';

const MediaPreview = ({
  isSubmitting: isSubmiting,
  className,
}: {
  isSubmitting: boolean;
  className?: string;
}) => {
  const { files: media, removeFile: removeMedia } = useFileDraftStore();

  if (!media.length) return null;

  const handleRemove = async (file: AppFile) => {
    URL.revokeObjectURL(file.url);
    removeMedia(file.key);
    if (!file.url.startsWith('blob'))
      await removeFilesFromSupabase('app_files', [file.key]);
  };

  const isMediaOne = media.length === 1;

  return (
    <div className={cn('w-full', className)}>
      {media.length > 0 && (
        <div className="flex items-center px-2 pb-2 gap-2 overflow-x-auto max-w-dvw sm:max-w-[calc(100dvw-7.5rem)] w-full app-scrollbar-style scrollbar-h-0 sm:scrollbar-h-1.5">
          {media.map((m) => (
            <div
              key={m.key}
              className={cn(
                'relative group rounded-lg shrink-0 ',
                isMediaOne ? 'w-full' : 'w-50',
              )}
            >
              {m.type === 'image' ? (
                <img
                  src={m.url}
                  alt="uploaded preview"
                  className={cn(
                    'w-full object-cover rounded-lg',
                    isMediaOne ? 'h-auto' : 'max-h-45',
                  )}
                />
              ) : m.type === 'video' ? (
                <video
                  src={m.url}
                  controls
                  className={cn(
                    'w-full rounded-lg bg-black',
                    isMediaOne ? 'h-auto' : 'aspect-video',
                  )}
                />
              ) : null}

              <Button
                size="icon"
                variant="secondary"
                aria-label={`Remove ${m.type}`}
                onClick={() => handleRemove(m)}
                className="absolute bg-secondary/70 top-2 right-2 cursor-pointer"
                disabled={isSubmiting}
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

export default MediaPreview;
