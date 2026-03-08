import { create } from "zustand";

interface NoteEditorModalState {
  isOpen: boolean;
  editingNoteId: string | null;
  open: (noteId?: string) => void;
  close: () => void;
}

export const useNoteEditorModalStore = create<NoteEditorModalState>((set) => ({
  isOpen: false,
  editingNoteId: null,
  open: (noteId) => set({ isOpen: true, editingNoteId: noteId ?? null }),
  close: () => set({ isOpen: false, editingNoteId: null }),
}));
