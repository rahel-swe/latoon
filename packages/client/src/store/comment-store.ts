import { create } from 'zustand';

type CommentState = {
   isOpen: boolean;
   targetPostId: string;
   setTargetPostId: (id: string) => void;
   setOpen: (val: boolean) => void;
};

export const useCommentStore = create<CommentState>((set) => ({
   isOpen: false,
   targetPostId: '',
   setTargetPostId: (id) => set({ targetPostId: id }),
   setOpen: (val) => set({ isOpen: val }),
}));
