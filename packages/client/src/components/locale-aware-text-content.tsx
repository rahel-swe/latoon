'use client';

import { useLocaleTextStyle } from '@/src/hooks/locale/use-locale-text-style';
import { cn } from '@latoon/ui/lib/utils';
import { useTranslations } from 'next-intl';
import { useState } from 'react';

interface LocaleAwareTextContentProps {
   text: string;
   maxChars?: number;
   shouldExpandable?: boolean;
   className?: string;
}

const LocaleAwareTextContent = ({
   text,
   maxChars = 170,
   shouldExpandable = true,
   className,
}: LocaleAwareTextContentProps) => {
   const [expanded, setExpanded] = useState(false);
   const { localeStyle } = useLocaleTextStyle();
   const tCommon = useTranslations('Common');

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
            'text-sm leading-relaxed transition-all duration-500 ease-in-out',
            locale.localeClassName,
            className
         )}
         dir={locale.dir}
      >
         <span>{displayText}</span>

         {shouldExpandable && isTruncated && (
            <span
               onClick={toggle}
               aria-expanded={expanded}
               data-prevent-post-navigation="true"
               className="cursor-pointer text-sky-300"
            >
               {expanded ? tCommon('less') : tCommon('more')}
            </span>
         )}
      </p>
   );
};

export default LocaleAwareTextContent;
