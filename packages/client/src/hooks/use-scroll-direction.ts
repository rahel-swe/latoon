import { useEffect, useRef, useState, startTransition } from "react";

export type ScrollDirection = "up" | "down" | "none";

export const useScrollDirection = (
  scrollContainerId?: string,
  throttleMs: number = 100,
) => {
  const [scrollDirection, setScrollDirection] =
    useState<ScrollDirection>("none");

  const lastYRef = useRef<number>(0);
  const timeoutRef = useRef<number | null>(null);

  useEffect(() => {
    // Resolve element now (fall back to window)
    const el: HTMLElement | Window | null =
      document.getElementById(scrollContainerId ?? "app-scroll-container") ??
      window;
    if (!el) return;

    const getScrollY = () =>
      el instanceof Window ? window.scrollY : (el as HTMLElement).scrollTop;

    // initialise lastY
    lastYRef.current = getScrollY();

    const updateDirection = () => {
      const current = getScrollY();
      const newDirection: ScrollDirection =
        current > lastYRef.current
          ? "down"
          : current < lastYRef.current
            ? "up"
            : "none";

      // mark as non-urgent so UI work (like heavy rendering) won't be blocked
      startTransition(() => setScrollDirection(newDirection));

      lastYRef.current = current;
      timeoutRef.current = null;
    };

    const handleScroll = () => {
      if (timeoutRef.current == null)
        // schedule the throttled update
        timeoutRef.current = window.setTimeout(updateDirection, throttleMs);
    };

    el.addEventListener("scroll", handleScroll, { passive: true });

    return () => {
      el.removeEventListener("scroll", handleScroll);
      if (timeoutRef.current != null) {
        clearTimeout(timeoutRef.current);
      }
    };
  }, [scrollContainerId, throttleMs]);

  return { scrollDirection };
};
