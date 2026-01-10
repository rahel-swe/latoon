import { Button } from '@/components/ui/button';
import { useAppHeaderStore } from '@/store/app-header-store';
import { Search, X } from 'lucide-react';
import Input from './form/input';
import { cn } from '@/lib/utils';
import { motion, AnimatePresence } from 'framer-motion';
import { usePostQueryStore } from '@/store/post-query-store';

export const HomeHeader = () => {
  const { setIsSearchVisible, isSearchVisible } = useAppHeaderStore();
  const setSearchText = usePostQueryStore((s) => s.setSearchText);

  return (
    <AnimatePresence>
      {isSearchVisible && (
        <motion.header
          initial={{ opacity: 0, y: -20, height: 0 }}
          animate={{ opacity: 1, y: 0, height: 'auto' }}
          exit={{ opacity: 0, y: -20, height: 0 }}
          transition={{ duration: 0.3, ease: 'easeInOut' }}
          className={cn(
            'w-full shadow-md px-4 flex items-center justify-between border-b border-border bg-background py-2 md:mb-2'
          )}
        >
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
            className="ml-2"
          >
            <X />
          </Button>
        </motion.header>
      )}
    </AnimatePresence>
  );
};

export default HomeHeader;
