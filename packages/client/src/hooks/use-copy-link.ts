import { useState } from 'react';

export const useCopyLink = () => {
   const [isLinkCopied, setIsLinkCopied] = useState(false);

   const handleCopyLink = async (path: string) => {
      try {
         await navigator.clipboard.writeText(path);
         setIsLinkCopied(true);

         setTimeout(() => setIsLinkCopied(false), 2000);
         return true;
      } catch (err) {
         console.error('Failed to copy:', err);
         return false;
      }
   };

   return { isLinkCopied, handleCopyLink };
};
