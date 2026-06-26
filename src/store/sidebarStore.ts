import { create } from "zustand";

interface SidebarState {
  toggle: boolean;
  openSidebar: () => void;
  closeSidebar: () => void;
}

export const useSidebarStore = create<SidebarState>((set) => ({
  toggle: false,
  openSidebar: () => set({ toggle: true }),
  closeSidebar: () => set({ toggle: false }),
}));
