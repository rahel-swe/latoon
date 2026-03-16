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
    <div className="sm:hidden flex items-center justify-between pb-1.5 ps-5 pe-2.5">
      <Button
        variant={"outline"}
        size={"icon-lg"}
        className="cursor-pointer backdrop-blur-3xl border bg-secondary/20 border-border/50 hover:bg-secondary/30 size-11.5"
        onClick={() => router.back()}
      >
        <ArrowLeft className="rtl:rotate-180 size-5" />
      </Button>
      <AppHeaderRight />
    </div>
  );
};

export default PostDetailsHeader;
