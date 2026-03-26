import PageNavigationHeader from "@/src/components/page-navigation-header";

const AdminPage = () => {
  return (
    <div className="flex flex-col">
      <header className="ms-4 mt-4">
        <PageNavigationHeader
          title="Admin Panel"
          titleClassName="text-2xl font-semibold"
        />
      </header>

      <h2 className="mx-auto mt-32 text-xl">Admin Page</h2>
    </div>
  );
};

export default AdminPage;
