"use client";

import SingleSelectFilter from "@/src/components/single-select-filter";
import DirectoryCard from "@/src/components/directory/directory-card";
import { organizations } from "@/src/constants/directories";

const DirectoryPage = () => {
  return (
    <div className="flex flex-col max-w-dvw w-full pt-18 sm:pt-4 sm:h-full sm:min-h-0 sm:overflow-y-auto app-scrollbar-style sm:scrollbar-w-2">
      <div className="w-full">
        <SingleSelectFilter />
      </div>
      <div className="grid gap-y-4 min-w-0 p-4">
        {organizations.map((org) => (
          <DirectoryCard key={org._id} org={org} />
        ))}
      </div>
    </div>
  );
};

export default DirectoryPage;
