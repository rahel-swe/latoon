"use client";

import React from "react";
import { cn } from "@latoon/ui/lib/utils";
import { CreateType } from "../constants/create-items";
import { Button } from "@latoon/ui/components/button";
import { Link } from "../i18n/navigation";
import { useTranslations } from "next-intl";

export type CreateMode = "new" | "edit";

const CreateHeader = ({
  type,
  mode,
  className,
}: {
  type: CreateType;
  mode: CreateMode;
  className?: string;
}) => {
  const tCommon = useTranslations("Common");
  const tCreate = useTranslations("Create.titles");

  return (
    <div className={cn("px-4 flex items-center border-b py-4", className)}>
      <Link href={"/feed"}>
        <Button variant={"secondary"} className="cursor-pointer">
          {tCommon("cancel")}
        </Button>
      </Link>
      <h2 className="text-2xl text-center font-bold whitespace-nowrap w-min absolute top-10 left-1/2 -translate-x-1/2 -translate-y-1/2">
        {tCreate(`${type}.${mode}`)}
      </h2>
    </div>
  );
};

export default CreateHeader;
