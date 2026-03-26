"use client";

import SingleSelectFilter from "@/src/components/single-select-filter";
import DirectoryCard from "@/src/components/directory/directory-card";
import { directoryCategoriesSelectItems } from "@/src/constants/categories";
import { organizations } from "@/src/constants/directories";
import { RadioGroupItem } from "@latoon/ui/components/radio-group";
import { Label } from "@latoon/ui/components/label";
import { cn } from "@latoon/ui/lib/utils";

const DirectoryPage = () => {
  return (
    <div className="w-full overflow-hidden pt-14 sm:pt-0 sm:h-full sm:min-h-0 sm:overflow-y-auto">
      <SingleSelectFilter onValueChange={() => {}} selectedValue={"all"}>
        {directoryCategoriesSelectItems.map((option) => (
          <div key={option.value}>
            <RadioGroupItem
              value={option.value}
              className="peer sr-only"
              id={option.value}
            />
            <Label
              htmlFor={option.value}
              className={cn(
                "bg-secondary py-2.5 px-4 w-max text-secondary-foreground dark:peer-data-[state=checked]:bg-white dark:peer-data-[state=checked]:text-background peer-data-[state=checked]:bg-black peer-data-[state=checked]:text-background rounded-sm cursor-pointer",
              )}
            >
              {option.label}
            </Label>
          </div>
        ))}
      </SingleSelectFilter>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mx-4 mb-18 sm:mb-4">
        {organizations.map((org) => (
          <DirectoryCard key={org._id} org={org} />
        ))}
      </div>
    </div>
  );
};

export default DirectoryPage;
