"use client";

import React from "react";
import { cn } from "@latoon/ui/lib/utils";
import { CreateType } from "../constants/create-items";
import { Button } from "@latoon/ui/components/button";
import { Link } from "../i18n/navigation";
import { useTranslations } from "next-intl";
import { Spinner } from "@latoon/ui/components/spinner";

export type CreateMode = "new" | "edit";

const CreateHeader = ({
  type,
  mode,
  commitPostChanges,
  isSubmitting,
  disabled,
  className,
}: {
  type: CreateType;
  mode: CreateMode;
  disabled: boolean;
  commitPostChanges: () => Promise<void>;
  isSubmitting: boolean;
  className?: string;
}) => {
  const tCommon = useTranslations("Common");
  const tCreate = useTranslations("Create");

  return (
    <div className={cn("px-4 flex items-center border-b py-4", className)}>
      <Link href={"/feed"}>
        <Button
          variant={"secondary"}
          className="cursor-pointer"
          disabled={isSubmitting}
        >
          {tCommon("cancel")}
        </Button>
      </Link>
      <h2 className="text-2xl text-center font-bold whitespace-nowrap w-min absolute top-10 left-1/2 -translate-x-1/2 -translate-y-1/2">
        {tCreate(`titles.${type}.${mode}`)}
      </h2>
      <Button
        className="absolute top-4 inset-e-4"
        disabled={disabled || isSubmitting}
        onClick={commitPostChanges}
      >
        {tCreate("submitButton.post")}
        {isSubmitting && <Spinner strokeWidth={3} />}
      </Button>
    </div>
  );
};

export default CreateHeader;
