import { create } from 'zustand';

interface FormStorType {
  isShowPassword: boolean;
  onShowPassword?: () => void;
}

export const useFormStore = create<FormStorType>((set) => ({
  isShowPassword: false,
  onShowPassword: () =>
    set((state) => ({ isShowPassword: !state.isShowPassword })),
}));
