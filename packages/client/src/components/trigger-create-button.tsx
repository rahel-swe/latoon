"use client";

import { Button } from "@latoon/ui/components/button";
import { cn } from "@latoon/ui/lib/utils";
import { Plus } from "lucide-react";
import { useTranslations } from "next-intl";
import { forwardRef } from "react";
import { useMediaQuery } from "../hooks/use-media-query";

type TriggerCreateButtonProps = React.ComponentPropsWithoutRef<typeof Button>;

const TriggerCreateButton = forwardRef<
  HTMLButtonElement,
  TriggerCreateButtonProps
>(({ className, children, ...props }, ref) => {
  const isMobile = useMediaQuery("(max-width: 640px)");
  const tCommon = useTranslations("Common");

  return isMobile ? (
    <Button
      ref={ref}
      type="button"
      variant="outline"
      className={cn("py-6 shrink-0 rounded-full bg-secondary/50", className)}
      {...props}
    >
      {children ?? tCommon("create")}
    </Button>
  ) : (
    <Button
      ref={ref}
      type="button"
      size="icon"
      className={cn("hidden rounded-[0.7rem] sm:flex", className)}
      {...props}
    >
      {children ?? <Plus className="size-5" />}
    </Button>
  );
});

TriggerCreateButton.displayName = "TriggerCreateButton";

export default TriggerCreateButton;
