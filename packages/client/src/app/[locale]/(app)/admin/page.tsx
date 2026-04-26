import PageNavigationHeader from '@/src/components/page-navigation-header';
import VerificationAdminDemo from '@/src/components/verification/admin-domain';

const AdminPage = () => {
   return (
      <div className="mx-auto md:px-6 sm-pt-page sm:h-full sm:min-h-0 sm:overflow-y-auto">
         <PageNavigationHeader
            title="Verification Hub"
            backButtonClassName="sm:hidden"
         />

         <VerificationAdminDemo />
      </div>
   );
};

export default AdminPage;
