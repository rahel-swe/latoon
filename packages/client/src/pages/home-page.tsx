import HomeHeader from '@/components/home-header';
import PostGrid from '@/components/post/post-grid';

const HomePage = () => {
  return (
    <div className="w-full overflow-x-hidden mb-16">
      <HomeHeader />
      <PostGrid />
    </div>
  );
};

export default HomePage;
