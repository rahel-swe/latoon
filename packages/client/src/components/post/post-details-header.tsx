import { Button } from "@latoon/ui/components/button";
import AppHeaderRight from "../app-header-right";
import { ArrowLeft } from "lucide-react";
import { useRouter as useNextIntlRouter } from "@/src/i18n/navigation";
import { useRouter } from "@bprogress/next/app";

const PostDetailsHeader = () => {
  const router = useRouter({
    customRouter: useNextIntlRouter,
  });

  return (
    <div className="sm:hidden flex items-center justify-between pb-1.5 px-2">
      <Button
        variant={"outline"}
        size={"icon-lg"}
        onClick={() => router.back()}
        className="ms-2"
      >
        <ArrowLeft className="rtl:rotate-180" />
      </Button>
      <AppHeaderRight />
    </div>
  );
};

export default PostDetailsHeader;
