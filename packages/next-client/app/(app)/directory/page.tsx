'use client';

import CategorySelectFilter from '@/components/category-select-filter';
import DirectoryCard from '@/components/directory/directory-card';
import SearchInput from '@/components/form/search-input';
import { directoryCategoriesSelectItems } from '@/constants/categories';
import { organizations } from '@/constants/directories';

const DirectoryPage = () => {
  return (
    <div className="flex flex-col">
      <SearchInput onSearchChange={() => {}} />

      <CategorySelectFilter
        onCategoryFilter={() => {}}
        items={directoryCategoriesSelectItems}
        checkedCategory={'all'}
      />
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mx-3 mb-18">
        {organizations.map((org) => (
          <DirectoryCard key={org._id} org={org} />
        ))}
      </div>
    </div>
  );
};

export default DirectoryPage;
