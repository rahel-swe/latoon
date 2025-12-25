import LostFoundPostForm from '@/components/post-form';
import { PostCard } from '@/components/post/post-card';
import { samplePosts } from '@/constants/posts';

const HomePage = () => {
  return (
    <div className="grid p-2 items-start gap-4">
      <LostFoundPostForm />
      <div className="flex flex-wrap items-start gap-4">
        {samplePosts.map((post) => (
          <PostCard
            id={post.id}
            type={post.type}
            state={post.state}
            userName="Khatibullah Rahel"
            userAvatar="https://i.pravatar.cc/100?img=5"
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
