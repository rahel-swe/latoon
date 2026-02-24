import { create } from 'zustand';

type CreateState = {
  isError: boolean;
  setError: (val: boolean) => void;
};

export const useCreateStore = create<CreateState>((set) => ({
  isError: false,
  setError: (val) => set({ isError: val }),
}));
