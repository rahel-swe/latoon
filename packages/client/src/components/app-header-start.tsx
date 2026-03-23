"use client";

import { Button } from "@latoon/ui/components/button";
import { ArrowLeft } from "lucide-react";
import { useTranslations } from "next-intl";
import { useBProgressRouter } from "../hooks/use-bprogress-router";
import AppDropdownMenu from "./app-dropdown-menu";
import AppLogo from "./app-logo";

type AppHeaderStartProps = {
  isMobile: boolean;
  isDetailsPage: boolean;
};

const AppHeaderStart = ({
  isMobile,
  isDetailsPage,
}: AppHeaderStartProps) => {
  const router = useBProgressRouter();
  const tCommon = useTranslations("Common");

  if (!isMobile) {
    return <AppLogo className="hidden sm:flex sm:ms-1.5" />;
  }

  if (isDetailsPage) {
    return (
      <Button
        variant="secondary"
        size="lg"
        className="mt-3 cursor-pointer rounded-full"
        onClick={() => router.back()}
      >
        <ArrowLeft className="size-5 rtl:rotate-180" />
        {tCommon("back")}
      </Button>
    );
  }

  return <AppDropdownMenu />;
};

export default AppHeaderStart;
