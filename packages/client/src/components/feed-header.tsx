"use client";

import { usePostQueryStore } from "@/src/store/post-query-store";
import SingleSelectFilter from "./single-select-filter";
import { postTypeOptions } from "@/src/constants/categories";
import { useQuerySearch } from "@/src/hooks/use-query-search";
import { useEffect } from "react";
import { EventType } from "@contracts/shared/types/post-types";
import { RadioGroupItem } from "@latoon/ui/components/radio-group";
import { Label } from "@latoon/ui/components/label";
import { cn } from "@latoon/ui/lib/utils";
import { useTranslations } from "next-intl";

const PostsGridHeader = () => {
  const { postQuery, setSearchText, setType } = usePostQueryStore();
  const [search] = useQuerySearch();
  const tPostType = useTranslations("Feed.eventTypes");
  const tCommon = useTranslations("Common");

  useEffect(() => {
    setSearchText(search);
  }, [search, setSearchText]);

  return (
    <div>
      <SingleSelectFilter
        selectedValue={postQuery.type || "all"}
        onValueChange={(v: string) => {
          if (v === "all") setType("");
          else setType(v as EventType);
        }}
      >
        {postTypeOptions.map((option) => (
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
              {option.value === "all"
                ? tCommon(option.value)
                : tPostType(`${option.value as EventType}.label`)}
            </Label>
          </div>
        ))}
      </SingleSelectFilter>
    </div>
  );
};

export default PostsGridHeader;
