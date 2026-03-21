import { Button } from "@latoon/ui/components/button";
import AppHeaderEnd from "../app-header-end";
import { ArrowLeft } from "lucide-react";
import { useRouter as useNextIntlRouter } from "@/src/i18n/navigation";
import { useRouter } from "@bprogress/next/app";

const DetailsPageHeader = () => {
  const router = useRouter({
    customRouter: useNextIntlRouter,
  });

  return (
    <div className="sm:hidden flex items-center h-18 justify-between ps-5 pe-2.5">
      <Button
        variant={"outline"}
        size={"icon-lg"}
        className="cursor-pointer rounded-full size-11.5"
        onClick={() => router.back()}
      >
        <ArrowLeft className="rtl:rotate-180 size-5" />
      </Button>
      <AppHeaderEnd />
    </div>
  );
};

export default DetailsPageHeader;
