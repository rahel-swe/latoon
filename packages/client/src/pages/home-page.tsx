import { PostCard } from '@/components/post/post-card';
import api from '@/lib/api-client';
import { useQuery } from '@tanstack/react-query';
import type { Post } from 'shared';

const HomePage = () => {
  const { data, isLoading, isError } = useQuery({
    queryKey: ['posts'],
    queryFn: () => api.get('/api/posts').then((res) => res.data),
  });

  if (isLoading) return <p className="text-center py-4">Loading posts…</p>;
  if (isError)
    return (
      <p className="text-center text-red-500 py-4">Failed to fetch posts</p>
    );

  return (
    <div className="w-full overflow-x-hidden sm:p-1 pt-2 mb-16">
      <div className="w-full overflow-x-hidden columns-sm gap-4">
        {data?.data?.map((post: Post) => (
          <div key={post._id} className="break-inside-avoid mb-4">
            <PostCard post={post} />
          </div>
        ))}
      </div>
    </div>
  );
};

export default HomePage;
