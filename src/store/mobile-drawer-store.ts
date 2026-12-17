import { create } from 'zustand';

// Open/closed state of the mobile navigation drawer. UI-only and not persisted, so opening the
// drawer never writes to the Learn progress key (`cs-hub-progress`).
interface MobileDrawerState {
  sidebarOpen: boolean;
  toggleSidebar: (open?: boolean) => void;
}

export const useMobileDrawer = create<MobileDrawerState>((set) => ({
  sidebarOpen: false,
  toggleSidebar: (open) => set((state) => ({ sidebarOpen: open ?? !state.sidebarOpen })),
}));
