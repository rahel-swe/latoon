import { Button } from '@/components/ui/button';
import { useAppHeaderStore } from '@/store/app-header-store';
import { usePostQueryStore } from '@/store/post-query-store';
import { AnimatePresence, motion } from 'framer-motion';
import { Search, X } from 'lucide-react';
import Input from './form/input';

export const HomeHeader = () => {
  const { setIsSearchVisible, isSearchVisible } = useAppHeaderStore();
  const setSearchText = usePostQueryStore((s) => s.setSearchText);

  return (
    <AnimatePresence>
      {isSearchVisible && (
        <motion.header
          initial={{ opacity: 0, y: -10, height: 0 }}
          animate={{ opacity: 1, y: 0, height: 'auto' }}
          exit={{ opacity: 0, y: -10, height: 0 }}
          transition={{ duration: 0.1, ease: 'easeInOut' }}
          className={'mx-2'}
        >
          <div className="w-full px-2 flex items-center justify-between bg-background py-1 md:py-1.5 max-w-xs md:max-w-md border mx-auto md:mr-auto mt-2 rounded-xl">
            <div className="flex-1">
              <Input
                type="text"
                placeholder="Search..."
                className="border-none bg-transparent dark:bg-transparent focus-visible:ring-0 text-sm"
                icons={{ leftIcon: Search }}
                onChange={(e) => setSearchText(e.target.value)}
              />
            </div>

            <Button
              variant="ghost"
              size="icon"
              onClick={() => setIsSearchVisible(false)}
              className=""
            >
              <X />
            </Button>
          </div>
        </motion.header>
      )}
    </AnimatePresence>
  );
};

export default HomeHeader;
