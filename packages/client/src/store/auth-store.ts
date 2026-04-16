import { create } from 'zustand';

interface AuthStoreState {
   isShowPassword: boolean;
   setShowPassword?: () => void;
}

export const useAuthStore = create<AuthStoreState>((set) => ({
   isShowPassword: false,
   setShowPassword: () =>
      set((state) => ({ isShowPassword: !state.isShowPassword })),
}));
