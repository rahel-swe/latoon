import { GraduationCap, Home, Library, Megaphone } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Tabs, TabsList, TabsTrigger } from './ui/tabs';
import { cn } from '@/lib/utils';

const TABS_VALUES = ['home', 'directory', 'notice-board', 'educational-hub'];

const AppTabs = ({
  pathname,
  className,
}: {
  pathname: string;
  className?: string;
}) => {
  const isTabActive = TABS_VALUES.find(
    (tab) => pathname.split('/').pop() === tab
  );

  return (
    <Tabs
      className={cn(
        'fixed bottom-3 z-30 md:absolute md:top-2.5 md:left-30 w-full lg:left-44 md:w-auto pointer-events-none px-2',
        className
      )}
      value={isTabActive || ''}
    >
      <TabsList className="mx-auto max-w-85  w-full flex border-x border-border py-7 md:py-6 px-4 rounded-full md:border-none md:px-0 backdrop-blur-sm xl:backdrop-blur md:bg-secondary/0  bg-secondary/30 pointer-events-auto">
        <TabsTrigger
          value="home"
          className="group p-4 data-[state=active]:shadow-none dark:data-[state=active]:bg-secondary/75 data-[state=active]:bg-secondary dark:text-foreground dark:data-[state=active]:border-border/50"
        >
          <Link to="/home" className="flex items-center gap-1" viewTransition>
            <Home />
            <span className="hidden lg:block group-data-[state=active]:block text-xs lg:border-b lg:border-border group-data-[state=active]:border-none">
              Home
            </span>
          </Link>
        </TabsTrigger>
        <TabsTrigger
          value="directory"
          className="group p-4 data-[state=active]:shadow-none dark:data-[state=active]:bg-secondary/75 data-[state=active]:bg-secondary dark:text-foreground dark:data-[state=active]:border-border/50"
        >
          <Link
            to="/directory"
            className="flex items-center gap-2 bg-transparent"
            viewTransition
          >
            <Library />
            <span className="hidden lg:block group-data-[state=active]:block text-xs lg:border-b lg:border-border group-data-[state=active]:border-none">
              Directory
            </span>
          </Link>
        </TabsTrigger>

        <TabsTrigger
          value="notice-board"
          className="group p-4 data-[state=active]:shadow-none dark:data-[state=active]:bg-secondary/75 data-[state=active]:bg-secondary dark:text-foreground dark:data-[state=active]:border-border/50"
        >
          <Link
            to="/notice-board"
            className="flex items-center gap-2"
            viewTransition
          >
            <Megaphone />
            <span className="hidden lg:block group-data-[state=active]:block text-xs lg:border-b lg:border-border group-data-[state=active]:border-none">
              Notice
            </span>
          </Link>
        </TabsTrigger>

        <TabsTrigger
          value="educational-hub"
          className="group p-4 data-[state=active]:shadow-none dark:data-[state=active]:bg-secondary/75 data-[state=active]:bg-secondary dark:text-foreground dark:data-[state=active]:border-border/50"
        >
          <Link
            to="/educational-hub"
            className="flex items-center gap-2"
            viewTransition
          >
            <GraduationCap />
            <span className="hidden lg:block group-data-[state=active]:block text-xs lg:border-b lg:border-border group-data-[state=active]:border-none">
              Learn
            </span>
          </Link>
        </TabsTrigger>
      </TabsList>
    </Tabs>
  );
};

export default AppTabs;
