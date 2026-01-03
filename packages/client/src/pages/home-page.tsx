import { PostCard } from '@/components/post/post-card';
import api from '@/lib/api-client';
import { useQuery } from '@tanstack/react-query';
import type { Post } from 'shared';

const HomePage = () => {
  const { data, isLoading, isError } = useQuery({
    queryKey: ['posts'],
    queryFn: () => api.get('/api/posts').then((res) => res.data),
  });

  if (isLoading) return <p>Post Fetching...</p>;
  if (isError) return <p className="text-red-400">Failed to fetch posts</p>;

  return (
    <div className="grid pt-2 md:p-2 items-start gap-4">
      <div className="flex flex-wrap items-start justify-center gap-4 mb-18">
        {data?.data?.map((post: Post) => (
          <PostCard key={post._id} post={post} />
        ))}
      </div>
    </div>
  );
};

export default HomePage;
