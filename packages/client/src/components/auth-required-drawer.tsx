import {
  Drawer,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
} from "@latoon/ui/components/drawer";

import { useTranslations } from "next-intl";
import AuthProvidersButtons from "./auth-providers-buttons";
import CreateTriggerButton from "./create-trigger-button";
import DrawerCloseButton from "./drawer-close-button";

type AuthRequiredDrawerProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
};

const AuthRequiredDrawer = ({
  open,
  onOpenChange,
}: AuthRequiredDrawerProps) => {
  const tCommon = useTranslations("Common");
  const tCreate = useTranslations("Create.CreateItem");

  return (
    <Drawer open={open} onOpenChange={onOpenChange}>
      <CreateTriggerButton />
      <DrawerContent>
        <DrawerHeader>
          <DrawerTitle>{tCommon("create")}</DrawerTitle>

          <DrawerDescription>{tCreate("description")}</DrawerDescription>
        </DrawerHeader>
        <AuthProvidersButtons />
        <DrawerFooter>
          <DrawerCloseButton />
        </DrawerFooter>
      </DrawerContent>
    </Drawer>
  );
};
export default AuthRequiredDrawer;
