"use client";

import { Button } from "@latoon/ui/components/button";
import { cn } from "@latoon/ui/lib/utils";
import { ArrowLeft } from "lucide-react";
import { useTranslations } from "next-intl";
import { useBProgressRouter } from "../hooks/use-bprogress-router";

type PageNavigationHeaderProps = {
  title?: string;
  titleClassName?: string;
  showBackButton?: boolean;
  backButtonClassName?: string;
};

const PageNavigationHeader = ({
  title,
  titleClassName,
  showBackButton = true,
  backButtonClassName,
}: PageNavigationHeaderProps) => {
  const router = useBProgressRouter();
  const tCommon = useTranslations("Common");

  return (
    <div className="flex items-center justify-between px-2.5 pt-2.5">
      {showBackButton && (
        <Button
          variant="secondary"
          size="lg"
          className={cn("cursor-pointer rounded-full", backButtonClassName)}
          onClick={() => router.back()}
        >
          <ArrowLeft className="size-5 rtl:rotate-180" />
          {tCommon("back")}
        </Button>
      )}
      {title && (
        <h4 className={cn("text-xl font-semibold", titleClassName)}>{title}</h4>
      )}
    </div>
  );
};

export default PageNavigationHeader;
