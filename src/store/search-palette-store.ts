import { create } from 'zustand';

// Open/closed state of the search palette, shared by the search buttons and the ⌘K shortcut.
interface SearchPaletteState {
  open: boolean;
  setOpen: (open: boolean) => void;
}

export const useSearchPalette = create<SearchPaletteState>((set) => ({
  open: false,
  setOpen: (open) => set({ open }),
}));
