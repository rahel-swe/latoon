'use client';

import { useQuerySearch } from '@/src/hooks/use-query-search';
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
} from '@latoon/ui/components/input-group';
import { Kbd } from '@latoon/ui/components/kbd';
import { cn } from '@latoon/ui/lib/utils';
import { SearchIcon } from 'lucide-react';

interface SearchInputProps {
  className?: string;
  placeholder?: string;
}

const SearchInput = ({
  placeholder = 'Search posts...',
  className,
}: SearchInputProps) => {
  const [searchValue, setSearchValue] = useQuerySearch();

  return (
    <InputGroup
      onFocus={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      className={cn(
        'border-none focus-visible:ring-0 py-6 pr-3 sm:max-w-80 md:max-w-100 w-full',
        className,
      )}
    >
      <InputGroupInput
        placeholder={placeholder}
        value={searchValue || ''}
        onChange={(e) => setSearchValue(e.target.value)}
      />
      <InputGroupAddon>
        <SearchIcon className={'size-5'} />
      </InputGroupAddon>
      <InputGroupAddon align={'inline-end'}>
        <Kbd>Crl+K</Kbd>
      </InputGroupAddon>
    </InputGroup>
  );
};

export default SearchInput;
