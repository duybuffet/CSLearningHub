import { create } from 'zustand';
import { persist } from 'zustand/middleware';

// Desktop sidebar hidden/shown. Persisted under its own key so it never touches Learn progress.
interface DesktopSidebarState {
  collapsed: boolean;
  toggleCollapsed: () => void;
}

export const useDesktopSidebar = create<DesktopSidebarState>()(
  persist(
    (set) => ({
      collapsed: false,
      toggleCollapsed: () => set((state) => ({ collapsed: !state.collapsed })),
    }),
    { name: 'cs-hub-desktop-sidebar' },
  ),
);
