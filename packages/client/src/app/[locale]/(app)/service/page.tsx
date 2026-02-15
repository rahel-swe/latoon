'use client';

import SingleSelectFilter from '@/src/components/single-select-filter';
import DirectoryCard from '@/src/components/directory/directory-card';
import { directoryCategoriesSelectItems } from '@/src/constants/categories';
import { organizations } from '@/src/constants/directories';

const DirectoryPage = () => {
  return (
    <div className="w-full h-[calc(100vh-4.5rem)] overflow-y-auto">
      <SingleSelectFilter
        onValueChange={() => {}}
        options={directoryCategoriesSelectItems}
        selectedValue={'all'}
      />
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mx-4 mb-18 sm:mb-4">
        {organizations.map((org) => (
          <DirectoryCard key={org._id} org={org} />
        ))}
      </div>
    </div>
  );
};

export default DirectoryPage;
