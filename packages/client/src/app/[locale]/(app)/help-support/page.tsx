import PageNavigationHeader from '@/src/components/page-navigation-header';

const HelpSupportPage = () => {
   return (
      <div className="pb-4 mx-auto md:px-6 sm-pt-page">
         <PageNavigationHeader
            title="Help & Suppor"
            backButtonClassName="sm:hidden"
         />

         <h2 className="mt-32 text-xl text-center">Help & Support Page</h2>
      </div>
   );
};

export default HelpSupportPage;
