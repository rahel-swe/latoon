import PostForm from '@/components/post/post-form';
import PostCardSkeleton from '@/components/skeletons/post-card-sckeleton';
import { authClient } from '@/lib/auth-client';
import { usePostByIdQuery } from '@/queries/posts-queries';
import { useParams } from 'react-router-dom';
import type { PostType } from 'contracts';

const PostComposerPage = () => {
  const { mode, type, id } = useParams<{
    mode: 'new' | 'edit';
    type?: PostType;
    id: string;
  }>();
  const { isPending, data: UserData } = authClient.useSession();
  const { data, isLoading } = usePostByIdQuery(id);

  if (isLoading || isPending) return <PostCardSkeleton />;

  return (
    <div className="w-full p-2 mb-16 sm:mb-2">
      <PostForm
        mode={mode ? mode : 'edit'}
        type={type as PostType}
        post={data?.data}
        authorId={UserData!.user!.id}
      />
    </div>
  );
};

export default PostComposerPage;
