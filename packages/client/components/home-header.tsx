'use client';

import { usePostQueryStore } from '@/store/post-query-store';
import SearchInput from './form/search-input';
import CategorySelectFilter from './category-select-filter';
import { postCategoriesSelectItems } from '@/constants/categories';

export const HomeHeader = () => {
  const { setSearchText, setCategory, postQuery } = usePostQueryStore();

  return (
    <div>
      <SearchInput onSearchChange={(e) => setSearchText(e.target.value)} />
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
