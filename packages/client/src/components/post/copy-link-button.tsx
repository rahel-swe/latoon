import { Button } from "@latoon/ui/components/button";
import { toast } from "@latoon/ui/components/sonner";
import { CheckCheck, Link } from "lucide-react";
import { useTranslations } from "next-intl";
import { useState } from "react";

const CopyLinkButton = ({
  link,
  className,
}: {
  link: string;
  className?: string;
}) => {
  const [copied, setCopied] = useState(false);
  const tCommon = useTranslations("Common.toast");
  const tEntity = useTranslations("Entities");

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(link);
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
      className={className}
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
