'use client';

import { X } from 'lucide-react';
import { Button } from '@latoon/ui/components/button';
import { useFileDraftStore } from '@/src/store/file-draft-store';
import { removeFilesFromSupabase } from '@/src/services/file/remove-file-service';
import type { AppFile } from '@contracts/shared/types/file-types';

const MediaPreview = ({
  isSubmitting: isSubmiting,
}: {
  isSubmitting: boolean;
}) => {
  const { files: media, removeFile: removeMedia } = useFileDraftStore();

  if (!media.length) return null;

  const handleRemove = async (file: AppFile) => {
    URL.revokeObjectURL(file.url);
    removeMedia(file.key);
    if (!file.url.startsWith('blob'))
      await removeFilesFromSupabase('app_files', [file.key]);
  };

  return (
    <div className="w-full">
      {media.length > 0 && (
        <div className="flex items-center px-2 pb-2 gap-2 overflow-x-auto max-w-dvw sm:max-w-[calc(100dvw-7.5rem)] w-full">
          {media.map((m) => (
            <div
              key={m.key}
              className="relative group rounded-lg shrink-0 w-50"
            >
              {m.type === 'image' ? (
                <img
                  src={m.url}
                  alt="uploaded preview"
                  className="w-full max-h-45 object-cover rounded-lg"
                />
              ) : m.type === 'video' ? (
                <video
                  src={m.url}
                  controls
                  className="w-full aspect-video rounded-lg bg-black"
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
