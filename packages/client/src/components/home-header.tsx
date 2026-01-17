import { usePostQueryStore } from '@/store/post-query-store';
import SearchInput from './form/search-input';
import CategorySelectFilter from './category-select-filter';
import type { PostCategoryType } from 'shared';

const CATEGORY_FILTER_ITEMS: { id: string; value: PostCategoryType }[] = [
  {
    id: 'r1',
    value: 'documents',
  },
  {
    id: 'r2',
    value: 'electronics',
  },
  {
    id: 'r3',
    value: 'money',
  },
  {
    id: 'r4',
    value: 'people',
  },
  {
    id: 'r6',
    value: 'animals',
  },
  {
    id: 'r7',
    value: 'other',
  },
];

export const HomeHeader = () => {
  const { setSearchText, setCategory, postQuery } = usePostQueryStore();

  return (
    <div>
      <SearchInput onSearchChange={(e) => setSearchText(e.target.value)} />
      <CategorySelectFilter
        onCategoryFilter={(v) => setCategory(v)}
        items={CATEGORY_FILTER_ITEMS}
        selectedCategory={postQuery.category}
      />
    </div>
  );
};

export default HomeHeader;
