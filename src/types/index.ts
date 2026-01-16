export interface WindowState {
  id: string;
  title: string;
  isOpen: boolean;
  isMinimized: boolean;
  isMaximized: boolean;
  position: { x: number; y: number };
  size: { width: number; height: number };
  zIndex: number;
}

export interface DockApp {
  id: string;
  name: string;
  icon: string;
}

export interface Photo {
  id: string;
  src: string;
  alt: string;
}

export interface Project {
  id: string;
  title: string;
  cover: string;
  photos: Photo[];
}
