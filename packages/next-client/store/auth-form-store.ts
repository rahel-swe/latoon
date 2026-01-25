import { create } from 'zustand';

interface AuthFormStoreState {
  isShowPassword: boolean;
  setShowPassword?: () => void;
}

export const useAuthFormStore = create<AuthFormStoreState>((set) => ({
  isShowPassword: false,
  setShowPassword: () =>
    set((state) => ({ isShowPassword: !state.isShowPassword })),
}));
