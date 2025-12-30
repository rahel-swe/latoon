import { BookOpen, Home, ListTree, Megaphone } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Tabs, TabsList, TabsTrigger } from './ui/tabs';

const TABS_VALUES = ['home', 'directory', 'notice-board', 'educational-hub'];

const AppTabs = ({ pathname }: { pathname: string }) => {
  const isTabActive = TABS_VALUES.find(
    (tab) => pathname.split('/').pop() === tab
  );

  return (
    <Tabs
      className="fixed bottom-4 w-full z-30 md:absolute md:top-2.5 md:left-30 lg:left-44 md:w-auto"
      value={isTabActive || ''}
    >
      <TabsList className="mx-auto flex border-x border-border py-6 px-4 rounded-full md:border-none md:px-0  bg-background/10 backdrop-blur-sm xl:backdrop-blur md:bg-transparent">
        <TabsTrigger
          value="home"
          className="group p-4 data-[state=active]:shadow-none dark:data-[state=active]:bg-background/55 dark:data-[state=active]:border-border/50"
        >
          <Link to="/home" className="flex items-center gap-1">
            <Home />
            <span className="hidden  group-data-[state=active]:block text-xs">
              Home
            </span>
          </Link>
        </TabsTrigger>
        <TabsTrigger
          value="directory"
          className="group p-4 data-[state=active]:shadow-none dark:data-[state=active]:bg-background/55 dark:data-[state=active]:border-border/50"
        >
          <Link
            to="/directory"
            className="flex items-center gap-2 bg-transparent"
          >
            <ListTree />
            <span className="hidden  group-data-[state=active]:block text-xs">
              Directory
            </span>
          </Link>
        </TabsTrigger>

        <TabsTrigger
          value="notice-board"
          className="group p-4 data-[state=active]:shadow-none dark:data-[state=active]:bg-background/55 dark:data-[state=active]:border-border/50"
        >
          <Link to="/notice-board" className="flex items-center gap-2">
            <Megaphone />
            <span className="hidden  group-data-[state=active]:block text-xs">
              Notice Board
            </span>
          </Link>
        </TabsTrigger>

        <TabsTrigger
          value="educational-hub"
          className="group p-4 data-[state=active]:shadow-none dark:data-[state=active]:bg-background/55 dark:data-[state=active]:border-border/50"
        >
          <Link to="/educational-hub" className="flex items-center gap-2">
            <BookOpen />
            <span className="hidden  group-data-[state=active]:block text-xs">
              Educational Hub
            </span>
          </Link>
        </TabsTrigger>
      </TabsList>
    </Tabs>
  );
};

export default AppTabs;
