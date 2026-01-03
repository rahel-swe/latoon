import { Button } from '../ui/button';
import UserAvatar from '../user-avatar';
import { CardHeader } from '../ui/card';
import PostTypeBadge from './post-type-badge';
import { authClient } from '@/lib/auth-client';
import { type PostFormValues, type PostType } from 'shared';
import { ArrowBigRightDash } from 'lucide-react';
import { useFormContext } from 'react-hook-form';
type PostHeaderProps = {
  type: PostType;
  onSubmit: (value: PostFormValues) => void;
  isUploading: boolean;
};
const PostCreatorHeader = ({
  type,
  onSubmit,
  isUploading,
}: PostHeaderProps) => {
  const { data, isPending } = authClient.useSession();
  const { handleSubmit, formState } = useFormContext<PostFormValues>();

  if (isPending) return <p>Loading...</p>;

  return (
    <CardHeader className="flex items-center justify-between">
      <div className="flex items-center gap-4">
        <UserAvatar className="size-12" />
        <div className="grid gap-2">
          <p className="text-sm font-semibold">{data?.user.name}</p>
          <PostTypeBadge postType={type} />
        </div>
      </div>

      <Button
        className="cursor-pointer"
        onClick={handleSubmit(onSubmit)}
        disabled={!formState.isValid || isUploading}
        size={'icon-lg'}
      >
        <ArrowBigRightDash />
      </Button>
    </CardHeader>
  );
};

export default PostCreatorHeader;
