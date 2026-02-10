'use client';

import { useQuerySearch } from '@/hooks/use-query-search';
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
} from '@latoon/ui/components/input-group';
import { SearchIcon } from 'lucide-react';

interface SearchInputProps {
  className?: string;
  placeholder?: string;
}

const SearchInput = ({
  placeholder = 'posts',
  className,
}: SearchInputProps) => {
  const [searchValue, setSearchValue] = useQuerySearch();

  return (
    <InputGroup
      onFocus={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      className={className}
    >
      <InputGroupInput
        placeholder={placeholder}
        value={searchValue || ''}
        onChange={(e) => setSearchValue(e.target.value)}
      />
      <InputGroupAddon>
        <SearchIcon />
      </InputGroupAddon>
    </InputGroup>
  );
};

export default SearchInput;
