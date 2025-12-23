import { Link } from 'react-router-dom';
import { TabsList, Tabs, TabsTrigger } from './ui/tabs';

const TABS_VALUES = ['home', 'directory', 'notice-board', 'educational-hub'];

const AppTabs = ({ pathname }: { pathname: string }) => {
  const isTabActive = TABS_VALUES.find(
    (tab) => pathname.split('/').pop() === tab
  );

  return (
    <Tabs
      className="lg:absolute lg:inset-x-0 lg:top-5 lg:max-w-120  overflow-auto scroll-smooth mt-2 px-4 lg:mx-auto lg:mt-0"
      value={isTabActive || ''}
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
