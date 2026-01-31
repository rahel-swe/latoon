'use client';

import CategorySelectFilter from '@/components/category-select-filter';
import { directoryCategoriesSelectItems } from '@/constants/categories';

const LearnPage = () => {
  return (
    <div className="flex flex-col">
      <header className="ml-4 mt-4">
        <h1 className="text-2xl font-semibold">Learn Something New</h1>
      </header>
      <CategorySelectFilter
        onCategoryFilter={() => {}}
        items={directoryCategoriesSelectItems}
        checkedCategory={'all'}
      />

      <h2 className="mx-auto mt-32 text-xl">Learn Page</h2>
    </div>
  );
};

export default LearnPage;
