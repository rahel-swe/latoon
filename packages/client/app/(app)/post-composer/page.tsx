'use client';

import PostForm from '@/components/post/post-form';
import PostCardSkeleton from '@/components/skeletons/post-card-sckeleton';
import { authClient } from '@/lib/auth-client';
import { usePostByIdQuery } from '@/queries/posts-queries';
import type { PostType } from '@contracts/shared/types/post-types';
import { useParams } from 'next/navigation';

export default function PostComposerPage() {
  const { mode, type, id } = useParams<{
    mode: 'new' | 'edit';
    type?: PostType;
    id?: string;
  }>();

  const { isPending, data: userData } = authClient.useSession();
  const { data, isLoading } = usePostByIdQuery(id ?? '');

  if (isLoading || isPending) return <PostCardSkeleton />;

  if (!userData?.user?.id) {
    return (
      <p className="text-red-400">You must be logged in to compose a post.</p>
    );
  }

  return (
    <div className="w-full p-2 mb-16 sm:mb-2">
      <PostForm
        mode={mode ?? 'edit'}
        type={type as PostType}
        post={data?.data}
        authorId={userData.user.id}
      />
    </div>
  );
}
