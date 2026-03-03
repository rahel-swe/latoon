"use client";
import { cn } from "@latoon/ui/lib/utils";

import { EVENT_TYPES_ITEMS } from "@/src/constants/event-types-items";
import { PostFormType } from "@contracts/shared/types/post-types";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "@latoon/ui/components/select";
import { Controller, useFormContext } from "react-hook-form";
import { useTranslations } from "next-intl";

interface EventTypeMenuProps {
  className?: string;
}

const EventTypeSelect = ({ className }: EventTypeMenuProps) => {
  const { control, watch } = useFormContext<PostFormType>();
  const tCreate = useTranslations("Feed.eventTypes");
  const tPostForm = useTranslations("Create.PostForm");

  if (!watch("event")) return null;

  return (
    <Controller
      control={control}
      name="type"
      render={({ field }) => (
        <Select value={field.value} onValueChange={field.onChange}>
          <SelectTrigger
            size="sm"
            className={cn("border-0 gap-1 px-2", className)}
          >
            <SelectValue placeholder={tPostForm("eventTypePlaceHolder")} />
          </SelectTrigger>
          <SelectContent position="popper" className="z-50">
            <SelectGroup>
              <SelectLabel>{tPostForm("eventTypePlaceHolder")}</SelectLabel>
              {EVENT_TYPES_ITEMS.map(({ key, icon: Icon, textColor }) => (
                <SelectItem key={key} value={key}>
                  <Icon className={`size-4.5 ${textColor}`} />
                  <span>{tCreate(`${key}.label`)}</span>
                </SelectItem>
              ))}
            </SelectGroup>
          </SelectContent>
        </Select>
      )}
    />
  );
};

export default EventTypeSelect;
