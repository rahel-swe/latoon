import { create } from 'zustand';

interface AuthFormStoreType {
  isShowPassword: boolean;
  onShowPassword?: () => void;
}

export const useAuthFormStore = create<AuthFormStoreType>((set) => ({
  isShowPassword: false,
  onShowPassword: () =>
    set((state) => ({ isShowPassword: !state.isShowPassword })),
}));
