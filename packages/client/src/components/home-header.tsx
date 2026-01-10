import { Button } from '@/components/ui/button';
import { useAppHeaderStore } from '@/store/app-header-store';
import { Search, X } from 'lucide-react';
import Input from './form/input';

export const HomeHeader = () => {
  const { setIsSearchVisible, isSeachVisible } = useAppHeaderStore();

  if (!isSeachVisible) return null;

  return (
    <header className="w-full shadow-md px-4 flex items-center justify-between border-b border-border py-0 bg-background pb-2">
      <div className="flex-1">
        <Input
          type="text"
          placeholder="Search..."
          className=" border-none bg-transparent dark:bg-transparent focus-visible:ring-0"
          icons={{
            leftIcon: Search,
          }}
        />
      </div>

      {/* Close Button */}
      <Button
        variant="ghost"
        size="icon"
        onClick={() => {
          setIsSearchVisible(false);
        }}
        className="ml-2"
      >
        <X />
      </Button>
    </header>
  );
};

export default HomeHeader;
