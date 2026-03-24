import { Button } from "@latoon/ui/components/button";
import { Plus } from "lucide-react";
import { cn } from "@latoon/ui/lib/utils";
import { useMediaQuery } from "../hooks/use-media-query";
import { useScrollDirection } from "../hooks/use-scroll-direction";
import { DrawerTrigger } from "@latoon/ui/components/drawer";
import { DialogTrigger } from "@latoon/ui/components/dialog";

const CreateTriggerButton = ({ modal }: { modal: "dialog" | "drawer" }) => {
  const isMobile = useMediaQuery("(max-width:40rem)");
  const { scrollDirection } = useScrollDirection();

  return (
    <>
      {modal === "drawer" ? (
        <DrawerTrigger asChild>
          <Button
            size="icon-lg"
            className={cn(
              "fixed bottom-22 right-6 z-50 rounded-sm transition-transform duration-300 scale-100 md:static",
              isMobile && scrollDirection === "down" && "scale-0",
            )}
          >
            <Plus className="size-6" />
          </Button>
        </DrawerTrigger>
      ) : (
        <DialogTrigger asChild>
          <Button
            size="icon-lg"
            className={cn(
              "fixed bottom-22 right-6 z-50 rounded-sm transition-transform duration-300 scale-100 md:static",
              isMobile && scrollDirection === "down" && "scale-0",
            )}
          >
            <Plus className="size-6" />
          </Button>
        </DialogTrigger>
      )}
    </>
  );
};

export default CreateTriggerButton;
