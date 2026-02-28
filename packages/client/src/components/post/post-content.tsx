'use client';

import { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';
import { Badge } from '@latoon/ui/components/badge';
import { cn } from '@latoon/ui/lib/utils';
import { useLocaleTextStyle } from '@/src/hooks/locale/use-locale-text-style';

interface PostContentProps {
  text: string;
  maxChars?: number;
  className?: string;
}

const PostContent = ({ text, maxChars = 180, className }: PostContentProps) => {
  const [expanded, setExpanded] = useState(false);

  const isTruncated = text.length > maxChars;

  const { localeStyle } = useLocaleTextStyle();

  return (
    <div className={cn('text-sm leading-relaxed', className)}>
      <p
        className={cn(
          'transition-all duration-500 ease-in-out',
          localeStyle(text).localeClassName,
          expanded ? 'line-clamp-none' : 'line-clamp-2',
        )}
        dir={localeStyle(text).dir}
      >
        {text}
      </p>

      {isTruncated && (
        <Badge
          variant={'outline'}
          className={`mt-1 flex items-center gap-0.5 cursor-pointer absolute bottom-6`}
          onClick={() => setExpanded((e) => !e)}
          aria-expanded={expanded}
        >
          {expanded ? (
            <>
              Show less
              <ChevronUp className="h-4 w-4" />
            </>
          ) : (
            <>
              Show more
              <ChevronDown className="h-4 w-4" />
            </>
          )}
        </Badge>
      )}
    </div>
  );
};

export default PostContent;
