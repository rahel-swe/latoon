import React from "react";
import AppSelect from "../form/app-select";
import { EVENT_TYPES_ITEMS } from "@/src/constants/event-types-items";
import { useTranslations } from "next-intl";
import { SelectItem } from "@latoon/ui/components/select";

const EventTypeSelect = () => {
  const tCreate = useTranslations("Feed.eventTypes");
  const tPostForm = useTranslations("Create.PostForm");

  return (
    <AppSelect
      selectFormName={"type"}
      placeholder={tPostForm("eventTypePlaceHolder")}
    >
      {EVENT_TYPES_ITEMS.map(({ key, icon: Icon, textColor }) => (
        <SelectItem key={key} value={key}>
          <Icon className={`size-4.5 ${textColor}`} />
          <span>{tCreate(`${key}.label`)}</span>
        </SelectItem>
      ))}
    </AppSelect>
  );
};

export default EventTypeSelect;
