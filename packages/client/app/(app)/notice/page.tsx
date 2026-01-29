'use client';

import CategorySelectFilter from '@/components/category-select-filter';
import SearchInput from '@/components/form/search-input';
import { directoryCategoriesSelectItems } from '@/constants/categories';

const NoticePage = () => {
  return (
    <div className="flex flex-col">
      <SearchInput onSearchChange={() => {}} />

      <CategorySelectFilter
        onCategoryFilter={() => {}}
        items={directoryCategoriesSelectItems}
        checkedCategory={'all'}
      />

      <h2 className="mx-auto mt-32 text-xl">Notice Board Page</h2>
    </div>
  );
};

export default NoticePage;
