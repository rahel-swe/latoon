import { usePostQueryStore } from '@/store/post-query-store';
import SearchInput from './form/search-input';

export const HomeHeader = () => {
  const setSearchText = usePostQueryStore((s) => s.setSearchText);

  return <SearchInput onSearchChange={(e) => setSearchText(e.target.value)} />;
};

export default HomeHeader;
