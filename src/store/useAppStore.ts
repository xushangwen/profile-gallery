import { create } from "zustand";
import { WindowState } from "@/types";

interface AppState {
  windows: Record<string, WindowState>;
  maxZIndex: number;

  openWindow: (id: string) => void;
  closeWindow: (id: string) => void;
  minimizeWindow: (id: string) => void;
  maximizeWindow: (id: string) => void;
  focusWindow: (id: string) => void;
  updateWindowPosition: (id: string, position: { x: number; y: number }) => void;
  updateWindowSize: (id: string, size: { width: number; height: number }) => void;
}

const defaultWindows: Record<string, WindowState> = {
  portfolio: {
    id: "portfolio",
    title: "Portfolio",
    isOpen: false,
    isMinimized: false,
    isMaximized: false,
    position: { x: 100, y: 80 },
    size: { width: 900, height: 600 },
    zIndex: 1,
  },
  about: {
    id: "about",
    title: "About",
    isOpen: false,
    isMinimized: false,
    isMaximized: false,
    position: { x: 150, y: 100 },
    size: { width: 500, height: 400 },
    zIndex: 1,
  },
  contact: {
    id: "contact",
    title: "Contact",
    isOpen: false,
    isMinimized: false,
    isMaximized: false,
    position: { x: 200, y: 120 },
    size: { width: 450, height: 350 },
    zIndex: 1,
  },
};

export const useAppStore = create<AppState>((set) => ({
  windows: defaultWindows,
  maxZIndex: 1,

  openWindow: (id) =>
    set((state) => {
      const newMaxZ = state.maxZIndex + 1;
      return {
        maxZIndex: newMaxZ,
        windows: {
          ...state.windows,
          [id]: {
            ...state.windows[id],
            isOpen: true,
            isMinimized: false,
            zIndex: newMaxZ,
          },
        },
      };
    }),

  closeWindow: (id) =>
    set((state) => ({
      windows: {
        ...state.windows,
        [id]: { ...state.windows[id], isOpen: false },
      },
    })),

  minimizeWindow: (id) =>
    set((state) => ({
      windows: {
        ...state.windows,
        [id]: { ...state.windows[id], isMinimized: true },
      },
    })),

  maximizeWindow: (id) =>
    set((state) => ({
      windows: {
        ...state.windows,
        [id]: {
          ...state.windows[id],
          isMaximized: !state.windows[id].isMaximized,
        },
      },
    })),

  focusWindow: (id) =>
    set((state) => {
      const newMaxZ = state.maxZIndex + 1;
      return {
        maxZIndex: newMaxZ,
        windows: {
          ...state.windows,
          [id]: { ...state.windows[id], zIndex: newMaxZ, isMinimized: false },
        },
      };
    }),

  updateWindowPosition: (id, position) =>
    set((state) => ({
      windows: {
        ...state.windows,
        [id]: { ...state.windows[id], position },
      },
    })),

  updateWindowSize: (id, size) =>
    set((state) => ({
      windows: {
        ...state.windows,
        [id]: { ...state.windows[id], size },
      },
    })),
}));
