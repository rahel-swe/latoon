import { PostCard } from '@/components/post/post-card';
import { samplePosts } from '@/constants/posts';

const HomePage = () => {
  return (
    <div className="grid p-2 items-start gap-4">
      <div className="flex flex-wrap items-start gap-4">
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
