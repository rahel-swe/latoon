import { create } from 'zustand';

type AppHeaderState = {
  isSeachVisible: boolean;
  setIsSearchVisible: (val: boolean) => void;
};

export const useAppHeaderStore = create<AppHeaderState>((set) => ({
  isSeachVisible: false,
  setIsSearchVisible: (val) => set({ isSeachVisible: val }),
}));
