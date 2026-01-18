import CategorySelectFilter from '@/components/category-select-filter';
import DirectoryCard from '@/components/directory/directory-card';
import SearchInput from '@/components/form/search-input';
import { directoryCategoriesSelectItems } from '@/constants/categories';
import { organizations } from '@/constants/directories';
import { useState } from 'react';

const DirectoryPage = () => {
  const [searchText, setSearchText] = useState('');

  return (
    <div className="flex flex-col">
      <SearchInput onSearchChange={(e) => setSearchText(e.target.value)} />

      <CategorySelectFilter
        onCategoryFilter={() => {}}
        items={directoryCategoriesSelectItems}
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
