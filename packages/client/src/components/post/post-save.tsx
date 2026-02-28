import {
  usePostSavesQuery,
  useSavePostMutation,
  useUnsavePostMutation,
} from '@/src/queries/save-query';
import { toast } from '@latoon/ui/components/sonner';
import { Toggle } from '@latoon/ui/components/toggle';
import { Bookmark } from 'lucide-react';
import { useMemo, useState } from 'react';

const PostSave = ({ userId, postId }: { userId?: string; postId: string }) => {
  const { data: savesData } = usePostSavesQuery();

  const isInitiallyLiked = useMemo(
    () => savesData?.data.some((save) => save.user._id === userId) || false,
    [savesData?.data, userId],
  );

  const [isSaved, setIsSaved] = useState<boolean>(isInitiallyLiked);

  const { mutate: savePost } = useSavePostMutation();
  const { mutate: unsavePost } = useUnsavePostMutation();

  const handleSave = () => {
    const nextSaved = !isSaved;
    setIsSaved(nextSaved);

    const mutation = nextSaved ? savePost : unsavePost;

    mutation(postId, {
      onError: () => setIsSaved(!nextSaved),
      onSuccess: () =>
        nextSaved
          ? toast.success('Post saved!')
          : toast.success('Post unsaved!'),
    });
  };

  return (
    <Toggle
      pressed={isSaved}
      onPressedChange={handleSave}
      aria-label="Save post"
      size="sm"
      className="data-[state=on]:bg-transparent data-[state=on]:*:[svg]:fill-blue-500 data-[state=on]:*:[svg]:stroke-blue-500 cursor-pointer"
    >
      <Bookmark className="size-5" />
    </Toggle>
  );
};

export default PostSave;
