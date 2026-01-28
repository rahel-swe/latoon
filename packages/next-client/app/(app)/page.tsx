import HomeHeader from '@/components/home-header';
import PostGrid from '@/components/post/post-grid';

const HomePage = () => {
  return (
    <div className="mb-16 sm:mb-2">
      <HomeHeader />
      <PostGrid />
    </div>
  );
};

export default HomePage;
