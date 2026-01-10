import HomeHeader from '@/components/home-header';
import PostGrid from '@/components/post/post-grid';

const HomePage = () => {
  return (
    <div className="w-full overflow-x-hidden sm:p-3 pt-2 mb-16">
      <HomeHeader />
      <PostGrid />
    </div>
  );
};

export default HomePage;
