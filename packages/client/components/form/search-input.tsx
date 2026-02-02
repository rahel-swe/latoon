'use client';

import { Button } from '@latoon/ui/components/button';
import { Search, X } from 'lucide-react';
import { Input } from '@latoon/ui/components/input';
import { useQuerySearch } from '@/hooks/use-query-search';
import { usePathname, useRouter } from 'next/navigation';
import IconInput from './icon-input';

const SearchInput = () => {
  const [searchValue, setSearchValue] = useQuerySearch();
  const pathname = usePathname();
  const targetPathname =
    ['feed', 'emergency', 'status', 'learn', 'service'].find(
      (item) => pathname.split('/').pop() === item,
    ) || '';
  const { push } = useRouter();

  return (
    <div className="flex items-center justify-between max-w-xs md:max-w-md md:mr-auto pl-1 text-xs bg-secondary/70 shadow-none mx-auto rounded-xl py-0.5">
      <IconInput
        type="text"
        placeholder={`Search${targetPathname && ' ' + targetPathname}...`}
        value={searchValue || ''}
        className="border-none bg-transparent dark:bg-transparent focus-visible:ring-0"
        onChange={(e) => setSearchValue(e.target.value)}
        icon={Search}
        onFocus={() => {
          if (!targetPathname) push('/feed');
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
      />

      {searchValue && (
        <Button
          variant="ghost"
          size="icon"
          onClick={() => searchValue && setSearchValue('')}
        >
          <X className="text-foreground/90 size-4 lg:size-3.5" />
        </Button>
      )}
    </div>
  );
};

export default SearchInput;
