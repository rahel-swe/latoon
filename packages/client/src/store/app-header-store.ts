import { create } from 'zustand';

type AppHeaderState = {
  isSearchVisible: boolean;
  setIsSearchVisible: (val: boolean) => void;
};

export const useAppHeaderStore = create<AppHeaderState>((set) => ({
  isSearchVisible: false,
  setIsSearchVisible: (val) => set({ isSearchVisible: val }),
}));
