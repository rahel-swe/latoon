import PostForm from '@/components/post/post-form';
import PostCardSkeleton from '@/components/skeletons/post-card-sckeleton';
import { usePostByIdQuery } from '@/queries/posts-queries';
import { useParams } from 'react-router-dom';
import type { PostType } from 'shared';

const PostComposerPage = () => {
  const { mode, type, id } = useParams<{
    mode: 'new' | 'edit';
    type?: PostType;
    id: string;
  }>();
  const { data, isLoading } = usePostByIdQuery(id);

  if (isLoading) return <PostCardSkeleton />;

  return (
    <div className="w-full p-2">
      <PostForm
        mode={mode ? mode : 'edit'}
        type={type as PostType}
        post={data?.data}
      />
    </div>
  );
};

export default PostComposerPage;
