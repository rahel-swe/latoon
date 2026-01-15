import { GraduationCap, Home, Library, Megaphone } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Tabs, TabsList, TabsTrigger } from './ui/tabs';
import { cn } from '@/lib/utils';

const TABS = [
  { value: 'feed', to: '/feed', icon: Home, label: 'Feed' },
  {
    value: 'directory',
    to: '/directory',
    icon: Library,
    label: 'Directory',
  },
  {
    value: 'notice-board',
    to: '/notice-board',
    icon: Megaphone,
    label: 'Notice',
  },
  {
    value: 'educational-hub',
    to: '/educational-hub',
    icon: GraduationCap,
    label: 'Learn',
  },
];

const AppTabs = ({
  pathname,
  className,
}: {
  pathname: string;
  className?: string;
}) => {
  const activeTab =
    TABS.find((tab) => pathname.split('/').pop() === tab.value)?.value ?? '';

  return (
    <Tabs
      className={cn(
        'fixed bottom-0 z-30 sm:absolute sm:left-30 w-full lg:left-44 sm:w-auto pointer-events-none',
        className
      )}
      value={activeTab}
    >
      <TabsList className="mx-auto max-w-dvw w-full flex border-t border-border py-7 md:py-6 sm:border-none md:px-0 backdrop-blur-xl sm:bg-transparent sm:backdrop-blur-none bg-secondary/40 pointer-events-auto rounded-none">
        {TABS.map(({ value, to, icon: Icon, label }) => (
          <TabsTrigger
            key={value}
            value={value}
            className="group px-4 py-4.5 
          data-[state=active]:shadow-none 
          dark:data-[state=active]:bg-secondary/0 
          data-[state=active]:bg-secondary/0 
          dark:text-foreground 
          data-[state=active]:border-none"
          >
            <Link
              to={to}
              className="group flex flex-col items-center gap-0.5 text-center"
            >
              <Icon
                className="size-4.5
              group-data-[state=active]:fill-black 
              group-data-[state=active]:stroke-black 
              dark:group-data-[state=active]:fill-white 
              dark:group-data-[state=active]:stroke-white
            "
              />
              <span
                className="hidden sm:block 
              group-data-[state=active]:block 
              text-[0.57rem] 
              group-data-[state=active]:sm:border-b border-border"
              >
                {label}
              </span>
            </Link>
          </TabsTrigger>
        ))}
      </TabsList>
    </Tabs>
  );
};

export default AppTabs;
