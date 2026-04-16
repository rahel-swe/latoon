import PageNavigationHeader from '@/src/components/page-navigation-header';

const SavePage = () => {
   return (
      <div className="pb-4 mx-auto md:px-6 sm-pt-page">
         <PageNavigationHeader
            title="Saved Content"
            backButtonClassName="sm:hidden"
         />

         <h2 className="mt-32 text-xl text-center">Saved Content Page</h2>
      </div>
   );
};

export default SavePage;
