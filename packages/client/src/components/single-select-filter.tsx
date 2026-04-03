"use client";

import { useState } from "react";
import { directoryCategoriesSelectItems as DIRECTORY_CATEGORIES_FILTER } from "@/src/constants/categories";
import { cn } from "@latoon/ui/lib/utils";
import { Button } from "@latoon/ui/components/button";

type SingleSelectFilterProps = {
  defaultValue?: string;
  includeAllOption?: boolean;
  allLabel?: string;
};

const SingleSelectFilter = ({
  defaultValue = "all",
  includeAllOption = true,
  allLabel = "All",
}: SingleSelectFilterProps) => {
  const [selected, setSelected] = useState(defaultValue);

  const handleClick = (value: string) => {
    setSelected(value);
  };

  return (
    <div className="flex items-center gap-2 px-2 pb-2 overflow-x-auto w-full min-w-0 app-scrollbar-style scrollbar-h-1.5">
      {/* Dynamic categories */}
      {DIRECTORY_CATEGORIES_FILTER.map((item) => (
        <Button
          key={item.value}
          type="button"
          variant={selected !== item.value ? "secondary" : "default"}
          onClick={() => handleClick(item.value)}
          className={cn("cursor-pointer")}
        >
          {item.label}
        </Button>
      ))}
    </div>
  );
};

export default SingleSelectFilter;
