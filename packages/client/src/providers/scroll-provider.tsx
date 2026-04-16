'use client';

import {
   createContext,
   useContext,
   useRef,
   useState,
   useEffect,
   startTransition,
} from 'react';

type ScrollDirection = 'up' | 'down' | 'none';

type ScrollContextType = {
   setScrollElement: (el: HTMLElement | null) => void;
   scrollDirection: ScrollDirection;
};

const ScrollContext = createContext<ScrollContextType | null>(null);

export const useScrollContext = () => {
   const ctx = useContext(ScrollContext);
   if (!ctx) throw new Error('useScrollContext must be used inside provider');
   return ctx;
};

export const ScrollProvider = ({ children }: { children: React.ReactNode }) => {
   const [scrollDirection, setScrollDirection] =
      useState<ScrollDirection>('none');

   const [element, setElement] = useState<HTMLElement | null>(null);

   const lastYRef = useRef(0);
   const timeoutRef = useRef<number | null>(null);

   const setScrollElement = (el: HTMLElement | null) => setElement(el);

   useEffect(() => {
      if (!element) return;

      const getScrollY = () => element.scrollTop;
      lastYRef.current = getScrollY();

      const update = () => {
         const current = getScrollY();

         const dir =
            current > lastYRef.current
               ? 'down'
               : current < lastYRef.current
                 ? 'up'
                 : 'none';

         startTransition(() => setScrollDirection(dir));

         lastYRef.current = current;
         timeoutRef.current = null;
      };

      const handleScroll = () => {
         if (timeoutRef.current == null) {
            timeoutRef.current = window.setTimeout(update, 100);
         }
      };

      element.addEventListener('scroll', handleScroll, { passive: true });

      return () => {
         element.removeEventListener('scroll', handleScroll);
         if (timeoutRef.current) clearTimeout(timeoutRef.current);
      };
   }, [element]);

   return (
      <ScrollContext.Provider value={{ setScrollElement, scrollDirection }}>
         {children}
      </ScrollContext.Provider>
   );
};
