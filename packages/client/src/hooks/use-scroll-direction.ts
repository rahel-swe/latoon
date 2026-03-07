import { useEffect, useState } from "react";

export type ScrollDirection = "up" | "down" | "none";

export const useScrollDirection = (
  scrollContainerId?: string,
  throttleMs: number = 100,
) => {
  const [scrollDirection, setScrollDirection] = useState<ScrollDirection>();

  useEffect(() => {
    // choose target: prefer ref if mounted, else window
    const el: HTMLElement | Window | null =
      document.getElementById(scrollContainerId ?? "app-scroll-container") ??
      window;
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

      setScrollDirection(newDirection);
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
  }, [scrollContainerId, throttleMs, setScrollDirection]);

  return { scrollContainerId, scrollDirection };
};
