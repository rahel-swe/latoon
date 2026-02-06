import { useUploadAvatar } from '@/hooks/use-upload-avatar';
import { Badge } from '@latoon/ui/components/badge';
import { Button } from '@latoon/ui/components/button';
import { toast } from '@latoon/ui/components/sonner';
import { Camera } from 'lucide-react';
import { useEffect, useRef } from 'react';

const ChangeAvatar = () => {
  const { isUploading, handleUpload, isError } = useUploadAvatar();
  const imageInputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    if (isError) toast.error('Failed to change avatar, please try again.');
  }, [isError]);

  return (
    <Button
      variant={'ghost'}
      className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 cursor-pointer flex items-center justify-center bg-secondary/40 h-8 w-8 p-1 rounded-[0.5rem]"
      onClick={() => imageInputRef.current?.click()}
      disabled={isUploading}
    >
      <input
        ref={imageInputRef}
        type="file"
        accept="image/*"
        hidden
        onChange={(e) => handleUpload(e.target.files)}
      />

      <Camera className="size-4.5" />
    </Button>
  );
};
export default ChangeAvatar;
