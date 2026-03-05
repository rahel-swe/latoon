// hooks/use-scroll-direction.ts
import { useEffect, RefObject } from "react";
import { useScrollStore, ScrollDirection } from "@/src/store/scroll-store";

export const useScrollDirection = (
  targetRef?: RefObject<HTMLElement | null>,
  throttleMs: number = 100,
) => {
  const setDirection = useScrollStore((s) => s.setDirection);
  useEffect(() => {
    const el = targetRef?.current ?? window;
    let lastScrollY = targetRef?.current
      ? targetRef.current.scrollTop
      : window.scrollY;
    let ticking = false;

    const updateDirection = () => {
      const currentScrollY = targetRef?.current
        ? targetRef.current.scrollTop
        : window.scrollY;
      const newDirection: ScrollDirection =
        currentScrollY > lastScrollY
          ? "down"
          : currentScrollY < lastScrollY
            ? "up"
            : "none";

      setDirection(newDirection);
      lastScrollY = currentScrollY;
      ticking = false;
    };

    const handleScroll = () => {
      if (!ticking) {
        ticking = true;
        setTimeout(updateDirection, throttleMs);
      }
    };

    el.addEventListener("scroll", handleScroll, { passive: true });
    return () => el.removeEventListener("scroll", handleScroll);
  }, [targetRef, throttleMs, setDirection]);
};
