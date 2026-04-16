import SingleSelectFilter from '@/src/components/single-select-filter';
import ServicesGrid from '@/src/components/service/services-grid';

const ServicePage = () => {
   return (
      <div
         className="flex flex-col max-w-dvw w-full main-page-pt sm:h-full sm:min-h-0 sm:overflow-y-auto app-scrollbar-style sm:scrollbar-w-2"
         id="services-scroll-container"
      >
         <div className="w-full">
            <SingleSelectFilter />
         </div>
         <ServicesGrid />
      </div>
   );
};

export default ServicePage;
