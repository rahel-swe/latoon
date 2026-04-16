import PageNavigationHeader from '@/src/components/page-navigation-header';

const AdminPage = () => {
   return (
      <div className="mx-auto md:px-6 sm-pt-page">
         <PageNavigationHeader
            title="Admin Panel"
            backButtonClassName="sm:hidden"
         />

         <h2 className="">Admin Page</h2>
      </div>
   );
};

export default AdminPage;
