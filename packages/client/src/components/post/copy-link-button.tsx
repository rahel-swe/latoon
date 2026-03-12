import { useCopyLink } from "@/src/hooks/use-copy-link";
import { Button } from "@latoon/ui/components/button";
import { toast } from "@latoon/ui/components/sonner";
import { CheckCheck, Link } from "lucide-react";
import { useTranslations } from "next-intl";
import { useEffect } from "react";

type Props = {
  path: string;
  variant?:
    | "link"
    | "default"
    | "destructive"
    | "outline"
    | "secondary"
    | "ghost";
  size?:
    | "default"
    | "xs"
    | "sm"
    | "lg"
    | "icon"
    | "icon-xs"
    | "icon-sm"
    | "icon-lg";
  className?: string;
};

const CopyLinkButton = ({
  path,
  variant = "ghost",
  size = "icon",
  className,
}: Props) => {
  const tCommon = useTranslations("Common.toast");
  const tEntity = useTranslations("Entities");
  const { handleCopyLink, isLinkCopied } = useCopyLink();

  useEffect(() => {
    if (isLinkCopied) toast.success(tCommon("linkCopied"));
  }, [isLinkCopied, tCommon, tEntity]);

  return (
    <Button
      onClick={() => handleCopyLink(path)}
      aria-label="Copy link"
      size={size}
      variant={variant}
      className={className}
    >
      {isLinkCopied ? (
        <CheckCheck className="size-4.5" />
      ) : (
        <Link className="size-4.5" />
      )}
    </Button>
  );
};

export default CopyLinkButton;
