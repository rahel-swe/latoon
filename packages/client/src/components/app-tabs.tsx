import { Link } from 'react-router-dom';
import { TabsList, Tabs, TabsTrigger } from './ui/tabs';

const AppTabs = () => {
  return (
    <Tabs className="bg-transparent" defaultValue="home">
      <div className="border-b px-2 pb-2 flex xl:absolute w-full mx-auto top-4 xl:pb-3">
        <TabsList className="mx-auto px-1 ">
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
      </div>
    </Tabs>
  );
};

export default AppTabs;
