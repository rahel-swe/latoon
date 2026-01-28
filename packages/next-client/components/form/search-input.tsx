'use client';

import { AnimatePresence, motion } from 'framer-motion';
import { Button } from '@latoon/ui/components/button';
import { Search, X } from 'lucide-react';
import IconInput from './icon-input';
import { useAppHeaderStore } from '@/store/app-header-store';
import type { ChangeEvent } from 'react';

const SearchInput = ({
  onSearchChange,
}: {
  onSearchChange: (e: ChangeEvent<HTMLInputElement>) => void;
}) => {
  const { setIsSearchVisible, isSearchVisible } = useAppHeaderStore();

  return (
    <AnimatePresence>
      {isSearchVisible && (
        <motion.header
          initial={{ opacity: 0, y: -5 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -5 }}
          transition={{ duration: 0.15, ease: 'easeInOut' }}
          className={'mx-2'}
        >
          <div className="w-full px-1 flex items-center justify-between bg-background py-0.5 max-w-xs md:max-w-md border mx-auto md:mr-auto mt-3 rounded-xl">
            <div className="flex-1">
              <IconInput
                type="text"
                placeholder="Search..."
                className="border-none bg-transparent dark:bg-transparent focus-visible:ring-0"
                onChange={onSearchChange}
                icon={Search}
              />
            </div>

            <Button
              variant="ghost"
              size="icon"
              onClick={() => setIsSearchVisible(false)}
            >
              <X />
            </Button>
          </div>
        </motion.header>
      )}
    </AnimatePresence>
  );
};

export default SearchInput;
