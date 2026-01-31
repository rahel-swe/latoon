'use client';

import CategorySelectFilter from '@/components/category-select-filter';
import DirectoryCard from '@/components/directory/directory-card';
import { directoryCategoriesSelectItems } from '@/constants/categories';
import { organizations } from '@/constants/directories';
import { Tabs, TabsList, TabsTrigger } from '@latoon/ui/components/tabs';

const DirectoryPage = () => {
  return (
    <div>
      <Tabs className={'mb-4 mt-2 mx-4'}>
        <TabsList
          variant={'line'}
          className="flex items-center justify-start w-full"
        >
          <TabsTrigger value={'directories'}>
            <span className="">Directories</span>
          </TabsTrigger>
          <TabsTrigger value={'emergency'}>
            <span className="">Emergency</span>
          </TabsTrigger>
        </TabsList>
      </Tabs>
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
