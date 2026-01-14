import { GraduationCap, Home, Library, Megaphone } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Tabs, TabsList, TabsTrigger } from './ui/tabs';
import { cn } from '@/lib/utils';

const TABS = [
  { value: 'home', to: '/home', icon: Home, label: 'Home', gap: 'gap-1' },
  {
    value: 'directory',
    to: '/directory',
    icon: Library,
    label: 'Directory',
    gap: 'gap-2',
  },
  {
    value: 'notice-board',
    to: '/notice-board',
    icon: Megaphone,
    label: 'Notice',
    gap: 'gap-2',
  },
  {
    value: 'educational-hub',
    to: '/educational-hub',
    icon: GraduationCap,
    label: 'Learn',
    gap: 'gap-2',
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
        'fixed bottom-0 z-30 md:absolute md:top-1 md:left-30 w-full lg:left-44 md:w-auto pointer-events-none',
        className
      )}
      value={activeTab}
    >
      <TabsList className="mx-auto max-w-dvw w-full flex border-t border-border py-7 md:py-6 px-4 md:border-none md:px-0 backdrop-blur-xl md:bg-secondary/0 md:backdrop-blur-none bg-secondary/40 pointer-events-auto rounded-none">
        {TABS.map(({ value, to, icon: Icon, label, gap }) => (
          <TabsTrigger
            key={value}
            value={value}
            className="group px-4  py-4.5 data-[state=active]:shadow-none dark:data-[state=active]:bg-secondary 
                       data-[state=active]:bg-secondary dark:text-foreground 
                       dark:data-[state=active]:border-none"
          >
            <Link to={to} className={`flex items-center ${gap}`} viewTransition>
              <Icon />
              <span
                className="hidden lg:block group-data-[state=active]:block text-xs 
                               lg:border-b lg:border-border group-data-[state=active]:border-none"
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
