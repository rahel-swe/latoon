'use client';

import { Button } from '@latoon/ui/components/button';
import { Search, X } from 'lucide-react';
import { useQuerySearch } from '@/hooks/use-query-search';
import { usePathname, useRouter } from 'next/navigation';
import InputWithIcon from './input-with-icon';
import { cn } from '@latoon/ui/lib/utils';

const SearchInput = ({ className }: { className?: string }) => {
  const [searchValue, setSearchValue] = useQuerySearch();
  const pathname = usePathname();
  const targetPathname =
    ['feed', 'emergency', 'status', 'learn', 'service'].find(
      (item) => pathname.split('/').pop() === item,
    ) || '';
  const { push } = useRouter();

  return (
    <div
      className={cn(
        'flex items-center justify-between max-w-md md:max-w-lg md:mr-auto pl-1 bg-secondary/70 shadow-none mx-auto rounded-md w-full',
        className,
      )}
    >
      <InputWithIcon
        type="text"
        placeholder={`Search${targetPathname && ' ' + targetPathname}...`}
        value={searchValue || ''}
        inputClassName="border-none bg-transparent dark:bg-transparent focus-visible:ring-0 py-5.5 w-full"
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
