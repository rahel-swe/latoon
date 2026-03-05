import { useEffect, RefObject } from "react";
import { useScrollStore, ScrollDirection } from "@/src/store/scroll-store";

export const useScrollDirection = (
  targetRef?: RefObject<HTMLElement | null>,
  throttleMs: number = 100,
) => {
  const setDirection = useScrollStore((s) => s.setDirection);

  useEffect(() => {
    // choose target: prefer ref if mounted, else window
    const el: HTMLElement | Window | null = targetRef?.current ?? window;
    if (!el) return;

    let lastScrollY =
      el instanceof Window ? window.scrollY : (el as HTMLElement).scrollTop;
    let ticking = false;

    const updateDirection = () => {
      const currentScrollY =
        el instanceof Window ? window.scrollY : (el as HTMLElement).scrollTop;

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
