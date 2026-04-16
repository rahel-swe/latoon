'use client';

import { useEffect } from 'react';
import { useScrollContext } from '@/src/providers/scroll-provider';
import { useMediaQuery } from '@/src/hooks/use-media-query';

export const useAppScroll = () => {
   const { setScrollElement, scrollDirection } = useScrollContext();
   const isMobile = useMediaQuery('(max-width:640px)');

   useEffect(() => {
      if (!isMobile) return;

      const el = document.getElementById('app-scroll-container');
      if (el) setScrollElement(el);

      return () => setScrollElement(null);
   }, [isMobile, setScrollElement]);

   return { scrollDirection };
};
