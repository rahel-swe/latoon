import PageNavigationHeader from '@/src/components/page-navigation-header';
import ServiceDetailsCard from '@/src/components/service/service-details-card';
import ServicesGridInDetailsPage from '@/src/components/service/services-grid-in-details-page';
import { serverApiGet } from '@/src/lib/server-api';
import { Service } from '@contracts/shared/types/service-type';

const ServiceDetailsPage = async ({ params }: { params: { id: string } }) => {
   const { id } = await params;
   const service = await serverApiGet<Service>({
      path: `/api/services/${id}`,
      options: { auth: true, cache: 'force-cache' },
   });

   return (
      <div className="flex grid-cols-2 h-full min-h-0 w-full">
         <ServicesGridInDetailsPage />
         <div className="w-full min-w-sm lg:max-w-2xl sm:h-full sm:min-h-0 sm:overflow-y-auto app-scrollbar-style scrollbar-w-0 md:scrollbar-w-2 pb-2.5 sm-pt-page">
            <PageNavigationHeader title="Service Details" />
            <ServiceDetailsCard service={service} />
         </div>
      </div>
   );
};

export default ServiceDetailsPage;
