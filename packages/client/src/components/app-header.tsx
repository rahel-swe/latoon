import AppHeaderRight from './app-header-right';
import AppLogo from './app-logo';
import SearchInput from './form/search-input';

export function AppHeader() {
  return (
    <header className="sticky top-0 z-40 flex flex-col gap-3 backdrop-blur-2xl transition-[width,height] ease-linear h-18 border-b px-4 sm:pl-6 pr-5 md:pr-5 bg-background/70 items-center justify-center w-full">
      <div className="flex items-center justify-between w-full gap-2">
        <AppLogo />
        <SearchInput className="hidden sm:flex ms-10 md:ms-0 me-auto rtl:mr-2" />
        <AppHeaderRight />
      </div>
    </header>
  );
}
