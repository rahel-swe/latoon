import { Button } from "@latoon/ui/components/button";
import { Plus } from "lucide-react";
import { cn } from "@latoon/ui/lib/utils";
import { useMediaQuery } from "../hooks/use-media-query";
import { DrawerTrigger } from "@latoon/ui/components/drawer";
import { DialogTrigger } from "@latoon/ui/components/dialog";
import { useTranslations } from "next-intl";

const CreateTriggerButton = () => {
  const isMobile = useMediaQuery("(max-width: 640px)");
  const tCommon = useTranslations("Common");

  return (
    <>
      {isMobile ? (
        <DrawerTrigger asChild>
          <Button
            variant={"outline"}
            className={cn("py-6 shrink-0 rounded-full  bg-secondary/50")}
          >
            {tCommon("create")}
          </Button>
        </DrawerTrigger>
      ) : (
        <DialogTrigger className="hidden sm:flex" asChild>
          <Button size="icon" className="rounded-[0.7rem]">
            <Plus className="size-5" />
          </Button>
        </DialogTrigger>
      )}
    </>
  );
};

export default CreateTriggerButton;
