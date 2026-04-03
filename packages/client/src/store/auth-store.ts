import { create } from "zustand";

interface AuthStoreState {
  isShowPassword: boolean;
  showAuthDrawer: boolean;
  setShowPassword?: () => void;
  setShowAuthDrawer: (show: boolean) => void;
}

export const useAuthStore = create<AuthStoreState>((set) => ({
  isShowPassword: false,
  showAuthDrawer: false,
  setShowPassword: () =>
    set((state) => ({ isShowPassword: !state.isShowPassword })),
  setShowAuthDrawer: (showAuthDrawer: boolean) =>
    set(() => ({ showAuthDrawer })),
}));
