'use client';

import { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';
import { Badge } from '@latoon/ui/components/badge';
import { isArabicFirstWords } from '@/src/lib/language-detector';

interface PostContentProps {
  text: string;
  maxChars?: number;
}

const PostContent = ({ text, maxChars = 180 }: PostContentProps) => {
  const [expanded, setExpanded] = useState(false);

  const isTruncated = text.length > maxChars;

  const isArabic = isArabicFirstWords(text);

  return (
    <div className="text-sm leading-relaxed">
      <p
        className={`transition-all duration-500 ease-in-out ${
          expanded ? 'line-clamp-none' : 'line-clamp-2'
        }
          ${isArabic ? 'font-arb' : 'font-sans'}`}
        dir={isArabic ? 'rtl' : 'ltr'}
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
