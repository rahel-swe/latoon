// store/scroll-store.ts
import { create } from "zustand";

export type ScrollDirection = "up" | "down" | "none";

type ScrollState = {
  direction: ScrollDirection;
  setDirection: (dir: ScrollDirection) => void;
};

export const useScrollStore = create<ScrollState>((set) => ({
  direction: "none",
  setDirection: (dir) => set({ direction: dir }),
}));
