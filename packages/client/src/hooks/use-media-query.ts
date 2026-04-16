'use client';

import { useEffect, useState } from 'react';

export function useMediaQuery(query: string) {
   const [matches, setMatches] = useState(false);

   useEffect(() => {
      if (typeof window === 'undefined') return;

      const mql = window.matchMedia(query);
      const onChange = (event: MediaQueryListEvent) =>
         setMatches(event.matches);

      queueMicrotask(() => {
         setMatches(mql.matches);
      });
      mql.addEventListener('change', onChange);

      return () => mql.removeEventListener('change', onChange);
   }, [query]);

   return matches;
}
