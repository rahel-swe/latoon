'use client';

import SingleSelectFilter from '@/src/components/single-select-filter';
import { directoryCategoriesSelectItems } from '@/src/constants/categories';

const NoticePage = () => {
  return (
    <div className="flex flex-col">
      <header className="ml-4 mt-4">
        <h1 className="text-2xl font-semibold">Your Content Status</h1>
      </header>
      <SingleSelectFilter
        onValueChange={() => {}}
        options={directoryCategoriesSelectItems}
        selectedValue={'all'}
      />

      <h2 className="mx-auto mt-32 text-xl">User Content Status Page</h2>
    </div>
  );
};

export default NoticePage;
