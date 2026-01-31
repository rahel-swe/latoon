'use client';

import { Button } from '@latoon/ui/components/button';
import { Search, X } from 'lucide-react';
import { Input } from '@latoon/ui/components/input';
import { useQuerySearch } from '@/hooks/use-query-search';
import { usePathname } from 'next/navigation';

const SearchInput = () => {
  const [searchValue, setSearchValue] = useQuerySearch();
  const pathname = usePathname();
  const targetPathname = pathname.split('/').pop();

  console.log(pathname);

  return (
    <div className="flex items-center justify-between max-w-xs md:max-w-md w-full border md:mr-auto pl-1 text-xs bg-background/90 shadow-none mx-auto rounded-xl">
      <Input
        type="text"
        placeholder={`Search ${targetPathname}...`}
        value={searchValue || ''}
        className="border-none bg-transparent dark:bg-transparent focus-visible:ring-0 flex-1"
        autoFocus
        onChange={(e) => setSearchValue(e.target.value)}
      />

      <Button
        variant="ghost"
        size="icon"
        onClick={() => {
          if (searchValue) setSearchValue('');

          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
      >
        {searchValue ? (
          <X className="text-foreground/90 size-4 lg:size-3.5" />
        ) : (
          <Search className="text-foreground/90 size-4 lg:size-3.5" />
        )}
      </Button>
    </div>
  );
};

export default SearchInput;
