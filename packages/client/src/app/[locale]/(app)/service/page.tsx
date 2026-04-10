"use client";

import SingleSelectFilter from "@/src/components/single-select-filter";
import ServiceCard from "@/src/components/service/service-card";
import { organizations as SERVICES } from "@/src/constants/services";

const ServicePage = () => {
  return (
    <div className="flex flex-col max-w-dvw w-full pt-18 sm:pt-4 sm:h-full sm:min-h-0 sm:overflow-y-auto app-scrollbar-style sm:scrollbar-w-2">
      <div className="w-full">
        <SingleSelectFilter />
      </div>
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4 min-w-0 p-4">
        {SERVICES.map((service) => (
          <ServiceCard key={service._id} service={service} />
        ))}
      </div>
    </div>
  );
};

export default ServicePage;
