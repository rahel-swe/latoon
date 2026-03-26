import { Button } from "@latoon/ui/components/button";
import { Plus } from "lucide-react";
import { cn } from "@latoon/ui/lib/utils";
import { useMediaQuery } from "../hooks/use-media-query";
import { DrawerTrigger } from "@latoon/ui/components/drawer";
import { DialogTrigger } from "@latoon/ui/components/dialog";

const CreateTriggerButton = () => {
  const isMobile = useMediaQuery("(max-width: 640px)");

  return (
    <>
      {isMobile ? (
        <DrawerTrigger asChild>
          <Button
            variant={"outline"}
            className={cn("py-6 shrink-0 rounded-xl")}
          >
            <Plus className="size-6" />
          </Button>
        </DrawerTrigger>
      ) : (
        <DialogTrigger asChild>
          <Button size="icon">
            <Plus className="size-5" />
          </Button>
        </DialogTrigger>
      )}
    </>
  );
};

export default CreateTriggerButton;
