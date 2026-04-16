import PageNavigationHeader from '@/src/components/page-navigation-header';

const DashboardPage = () => {
   return (
      <div className="pb-4 md:px-6 sm-pt-page">
         <PageNavigationHeader
            title="Dashbaord"
            backButtonClassName="sm:hidden"
         />

         <h2 className="mx-auto mt-32 text-xl text-center">Dashbaord Page</h2>
      </div>
   );
};

export default DashboardPage;
