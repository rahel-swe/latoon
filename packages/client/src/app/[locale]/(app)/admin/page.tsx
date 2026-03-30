import PageNavigationHeader from "@/src/components/page-navigation-header";

const AdminPage = () => {
  return (
    <div className="pb-4 mx-auto md:px-6">
      <PageNavigationHeader
        title="Admin Panel"
        backButtonClassName="sm:hidden"
      />

      <h2 className="mt-32 text-xl text-center">Admin Page</h2>
    </div>
  );
};

export default AdminPage;
