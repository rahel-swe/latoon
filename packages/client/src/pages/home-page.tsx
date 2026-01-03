import { PostCard } from '@/components/post/post-card';
import { samplePosts } from '@/constants/posts';
import api from '@/lib/api-client';
import { useQuery } from '@tanstack/react-query';

const HomePage = () => {
  const { data, isLoading, isError } = useQuery({
    queryKey: ['posts'],
    queryFn: () => api.get('/api/posts').then((res) => res.data),
  });

  if (isLoading) return <p>Post Fetching...</p>;
  if (isError) return <p className="text-red-400">Faild to fetch posts</p>;

  console.log(data);

  return (
    <div className="grid pt-2 md:p-2 items-start gap-4">
      <div className="flex flex-wrap items-start justify-center gap-4">
        {samplePosts.map((post) => (
          <PostCard
            id={post.id}
            key={post.id}
            type={post.type}
            status={post.status}
            userName={post.userName}
            userAvatar={post.userAvatar}
            timestamp={post.timestamp}
            content={{
              text: post.content.text,
              image: post.content.image,
            }}
          />
        ))}
      </div>
    </div>
  );
};

export default HomePage;
