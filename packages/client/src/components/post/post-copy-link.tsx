import { Button } from "@latoon/ui/components/button";
import { toast } from "@latoon/ui/components/sonner";
import {
  ClipboardCopy,
  Check,
  Copy,
  CopyCheck,
  Link2,
  Link,
  CheckCheck,
} from "lucide-react";
import { useTranslations } from "next-intl";
import { useState } from "react";

const APP_LINK = process.env.NEXT_PUBLIC_CLIENT_URL;

const CopyLinkButton = ({ endpoint }: { endpoint: string }) => {
  const [copied, setCopied] = useState(false);
  const tCommon = useTranslations("Common.toast");
  const tEntity = useTranslations("Entities");

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(APP_LINK + endpoint);
      setCopied(true);
      toast.success(tCommon("linkCopied", { entity: tEntity("post") }));
      // Reset after 2 seconds
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error("Failed to copy:", err);
    }
  };

  return (
    <Button
      onClick={handleCopy}
      aria-label="Copy link"
      variant={"ghost"}
      size="icon"
    >
      {copied ? (
        <CheckCheck className="size-4.5" />
      ) : (
        <Link className="size-4.5" />
      )}
    </Button>
  );
};

export default CopyLinkButton;
