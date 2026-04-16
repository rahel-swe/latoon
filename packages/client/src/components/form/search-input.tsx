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
import { useTranslations } from 'next-intl';

interface SearchInputProps {
   className?: string;
   placeholder?: string;
}

const SearchInput = ({ placeholder, className }: SearchInputProps) => {
   const [searchValue, setSearchValue] = useQuerySearch();
   const t = useTranslations('App.Header');

   return (
      <InputGroup
         onFocus={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
         className={cn(
            'focus-visible:ring-0 py-5.5 pe-3 w-full backdrop-blur-xl rounded-full',
            className
         )}
      >
         <InputGroupInput
            placeholder={placeholder ?? t('searchPlaceholder')}
            value={searchValue || ''}
            className=""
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
