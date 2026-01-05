import { Button } from '../ui/button';
import UserAvatar from '../user-avatar';
import { CardHeader } from '../ui/card';
import PostTypeBadge from './post-type-badge';
import { authClient } from '@/lib/auth-client';
import { type PostFormValues, type PostType } from 'shared';
import { ArrowBigRightDash } from 'lucide-react';
import { useFormContext } from 'react-hook-form';
import { Spinner } from '../ui/spinner';
import { usePostDraftStore } from '@/store/post-draft-store';
import { useEffect } from 'react';

type PostCreatorHeaderProps = {
  type: PostType;
  onSubmit: (value: PostFormValues) => void;
  isCreating: boolean;
};

const PostCreatorHeader = ({
  type,
  onSubmit,
  isCreating,
}: PostCreatorHeaderProps) => {
  const { data, isPending } = authClient.useSession();
  const { handleSubmit, formState } = useFormContext<PostFormValues>();
  const { setIsPostCreating, setAuthor } = usePostDraftStore();

  useEffect(() => {
    setIsPostCreating(isCreating);
  }, [isCreating, setIsPostCreating]);

  useEffect(() => {
    setAuthor(data!.user.id);
  }, [data, setAuthor]);

  if (isPending) return <p>Loading...</p>;

  return (
    <CardHeader className="flex items-center justify-between">
      <div className="flex items-center gap-4">
        <UserAvatar className="size-12 ml-4 sm:ml-0" />
        <div className="grid gap-2">
          <p className="text-sm font-semibold">{data?.user.name}</p>
          <PostTypeBadge postType={type} />
        </div>
      </div>

      <Button
        className="cursor-pointer"
        onClick={handleSubmit(onSubmit)}
        disabled={!formState.isValid || isCreating}
        size={'icon-lg'}
      >
        <ArrowBigRightDash />
        {isCreating && (
          <Spinner className="absolute size-12" strokeWidth={2.5} />
        )}
      </Button>
    </CardHeader>
  );
};

export default PostCreatorHeader;
