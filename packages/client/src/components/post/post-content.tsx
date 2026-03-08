"use client";

import { useState } from "react";
import { ChevronDown, ChevronUp } from "lucide-react";
import { cn } from "@latoon/ui/lib/utils";
import { useLocaleTextStyle } from "@/src/hooks/locale/use-locale-text-style";
import { useRouter as useNextIntlRouter } from "@/src/i18n/navigation";
import { useRouter } from "@bprogress/next/app";

interface PostContentProps {
  text: string;
  maxChars?: number;
  className?: string;
  id: string;
}

const PostContent = ({
  text,
  maxChars = 173,
  className,
  id,
}: PostContentProps) => {
  const [expanded, setExpanded] = useState(false);
  const router = useRouter({
    customRouter: useNextIntlRouter,
  });
  const { localeStyle } = useLocaleTextStyle();

  const isTruncated = text.length > maxChars;

  return (
    <p
      className={cn(
        "text-sm leading-relaxed transition-all duration-500 ease-in-out",
        localeStyle(text).localeClassName,
        className,
      )}
      dir={localeStyle(text).dir}
    >
      <span
        className={cn("cursor-pointer")}
        onClick={() => router.push(`/feed/${id}`)}
      >
        {text.length > maxChars
          ? expanded
            ? text
            : text.substring(0, maxChars) + "..."
          : text}
      </span>
      {isTruncated && (
        <span
          className={`ms-1 mt-1 items-center gap-0.5 cursor-pointer whitespace-nowrap border-b text-sky-400`}
          onClick={() => setExpanded((e) => !e)}
          aria-expanded={expanded}
        >
          {expanded ? (
            <>
              less
              <ChevronUp className="inline" size={15} />
            </>
          ) : (
            <>
              more
              <ChevronDown className="inline" size={15} />
            </>
          )}
        </span>
      )}
    </p>
  );
};

export default PostContent;
