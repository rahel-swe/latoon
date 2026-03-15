"use client";

import { useState } from "react";
import { ChevronDown, ChevronUp } from "lucide-react";
import { cn } from "@latoon/ui/lib/utils";
import { useLocaleTextStyle } from "@/src/hooks/locale/use-locale-text-style";

interface TextContentProps {
  text: string;
  maxChars?: number;
  className?: string;
}

export default function TextContent({
  text,
  maxChars = 170,
  className,
}: TextContentProps) {
  const [expanded, setExpanded] = useState(false);
  const { localeStyle } = useLocaleTextStyle();

  const locale = localeStyle(text);
  const isTruncated = text.length > maxChars;
  const displayText =
    isTruncated && !expanded ? `${text.slice(0, maxChars)} ` : text;

  const toggle = (e: React.MouseEvent) => {
    e.stopPropagation();
    setExpanded((v) => !v);
  };

  return (
    <p
      className={cn(
        "text-sm leading-relaxed transition-all duration-500 ease-in-out",
        locale.localeClassName,
        className,
      )}
      dir={locale.dir}
    >
      <span>{displayText}</span>

      {isTruncated && (
        <span
          onClick={toggle}
          aria-expanded={expanded}
          className="mt-1 cursor-pointer whitespace-nowrap border-b text-sky-400"
        >
          {expanded ? (
            <>
              Less <ChevronUp size={15} className="inline" />
            </>
          ) : (
            <>
              More <ChevronDown size={15} className="inline" />
            </>
          )}
        </span>
      )}
    </p>
  );
}
