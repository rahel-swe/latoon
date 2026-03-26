import PageNavigationHeader from "@/src/components/page-navigation-header";

const LearnPage = () => {
  return (
    <div className="flex flex-col pt-14 sm:pt-0">
      <header className="ms-4 mt-4">
        <PageNavigationHeader
          title="Learn Something New"
          titleClassName="text-2xl font-semibold"
        />
      </header>

      <h2 className="mx-auto mt-32 text-xl">Learn Page</h2>
    </div>
  );
};

export default LearnPage;
