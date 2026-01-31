'use client';

import { usePostQueryStore } from '@/store/post-query-store';
import CategorySelectFilter from './category-select-filter';
import { postCategoriesSelectItems } from '@/constants/categories';
import { useQuerySearch } from '@/hooks/use-query-search';
import { useEffect } from 'react';

export const HomeHeader = () => {
  const { setCategory, postQuery, setSearchText } = usePostQueryStore();
  const [search] = useQuerySearch();

  useEffect(() => {
    setSearchText(search);
  }, [search, setSearchText]);

  return (
    <div>
      <CategorySelectFilter
        onCategoryFilter={(v) => {
          if (v === 'all') setCategory('');
          else setCategory(v);
        }}
        checkedCategory={postQuery.category}
        items={postCategoriesSelectItems}
      />
    </div>
  );
};

export default HomeHeader;
