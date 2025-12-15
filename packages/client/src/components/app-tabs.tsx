import { Link } from 'react-router-dom';
import { TabsList, Tabs, TabsTrigger } from './ui/tabs';

const AppTabs = () => {
  return (
    <Tabs
      className="lg:absolute lg:inset-x-0 lg:top-5 lg:max-w-120  overflow-scroll scroll-smooth mt-2 px-4 scrollbar-hide lg:mx-auto lg:mt-0"
      defaultValue="home"
    >
      <TabsList className="mx-auto px-1 bg-transparent flex gap-4">
        <TabsTrigger value="home">
          <Link to="/home">Home</Link>
        </TabsTrigger>
        <TabsTrigger value="directory">
          <Link to="/directory">Directory</Link>
        </TabsTrigger>
        <TabsTrigger value="notice-board">
          <Link to="/notice-board">Notice Board</Link>
        </TabsTrigger>
        <TabsTrigger value="educational-hub">
          <Link to="/educational-hub">Educational Hub</Link>
        </TabsTrigger>
      </TabsList>
    </Tabs>
  );
};

export default AppTabs;
