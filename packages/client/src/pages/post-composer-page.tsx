import PostForm from '@/components/post/post-form';
import { useParams } from 'react-router-dom';
import type { PostType } from 'shared';

const PostComposerPage = () => {
  const { mode, type, id } = useParams<{
    mode: 'new' | 'edit';
    type?: PostType;
    id: string;
  }>();

  return (
    <div className="w-full p-2">
      <PostForm mode={mode} type={type as PostType} id={id} />
    </div>
  );
};

export default PostComposerPage;
