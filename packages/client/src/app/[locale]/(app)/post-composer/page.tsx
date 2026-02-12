'use client';

import PostForm, { PostMode } from '@/src/components/post/post-form';
import PostsCardsSkeleton from '@/src/components/skeletons/posts-cards-sckeleton';
import { usePostComposerParams } from '@/src/hooks/use-post-composer-params';
import { authClient } from '@/src/lib/auth-client';
import { usePostByIdQuery } from '@/src/queries/posts-queries';
import type { PostType } from '@contracts/shared/types/post-types';

export default function PostComposerPage() {
  const [params] = usePostComposerParams();

  const { isPending, data: userData } = authClient.useSession();
  const { data, isLoading } = usePostByIdQuery(params.id ?? '');

  if (isLoading || isPending) return <PostsCardsSkeleton />;

  if (!userData?.user?.id) {
    return (
      <p className="text-red-400">You must be logged in to compose a post.</p>
    );
  }

  return (
    <div className="w-full p-2 mb-16 sm:mb-2">
      <PostForm
        mode={(params.mode as PostMode) ?? 'edit'}
        type={params.type as PostType}
        post={data?.data}
        authorId={userData.user.id}
      />
    </div>
  );
}
