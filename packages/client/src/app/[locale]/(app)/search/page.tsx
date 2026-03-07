import SearchInput from "@/src/components/form/search-input";
import SectionLayout from "@/src/components/layouts/section-layout";

const SearchPage = () => {
  return (
    <SectionLayout title="Search">
      <SearchInput
        className="absolute right-4 top-1.5 max-w-90 sm:max-w-100 [@media(min-width:calc(53.6rem))]:right-2 [@media(min-width:calc(53.6rem))]:max-w-130 sm:hidden"
        placeholder="Search any public content"
      />
      <div>Search post, directories, and more...</div>
    </SectionLayout>
  );
};

export default SearchPage;
