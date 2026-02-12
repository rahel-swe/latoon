'use client';

import { usePostQueryStore } from '@/src/store/post-query-store';
import SingleSelectFilter from './single-select-filter';
import { postTypeOptions } from '@/src/constants/categories';
import { useQuerySearch } from '@/src/hooks/use-query-search';
import { useEffect } from 'react';
import { PostType } from '@contracts/shared/types/post-types';

export const FeedHeader = () => {
  const { postQuery, setSearchText, setType } = usePostQueryStore();
  const [search] = useQuerySearch();

  useEffect(() => {
    setSearchText(search);
  }, [search, setSearchText]);

  return (
    <div>
      <SingleSelectFilter
        selectedValue={postQuery.type || 'all'}
        options={postTypeOptions}
        onValueChange={(v: string) => {
          if (v === 'all') setType('');
          else setType(v as PostType);
        }}
      />
    </div>
  );
};

export default FeedHeader;
