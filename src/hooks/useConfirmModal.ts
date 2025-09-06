import { create } from "zustand";

export type ConfirmModal = {
  title?: string;
  description?: string;
  onConfirm: () => void;
}

type ConfirmModalStore = {
  open: boolean;
  title: string | undefined;
  description: string | undefined;
  onConfirm: () => void;
  showConfirmModal: (data: ConfirmModal) => void;
  closeConfirmModal: () => void;
}

export const useConfirmModal = create<ConfirmModalStore>()((set) => ({
  open: false,
  title: undefined,
  description: undefined,
  onConfirm: () => { },
  showConfirmModal: (data: ConfirmModal) => set({
    open: true,
    ...data
  }),
  closeConfirmModal: () => set({
    open: false,
    title: undefined,
    description: undefined,
    onConfirm: () => { }
  })
}));