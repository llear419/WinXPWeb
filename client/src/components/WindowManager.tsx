import React, { createContext, useContext, useState, useEffect } from "react";
import { type File } from "@shared/schema";
import { AnimatePresence } from "framer-motion";

export type WindowType = "notepad" | "explorer" | "browser" | "error" | "game" | "terminal" | "control-panel" | "email" | "printers";

export interface WindowInstance {
  id: string;
  type: WindowType;
  title: string;
  fileId?: number; // If linked to a file
  isMinimized: boolean;
  isMaximized: boolean;
  zIndex: number;
}

interface WindowContextType {
  windows: WindowInstance[];
  activeWindowId: string | null;
  openWindow: (type: WindowType, title: string, fileId?: number) => void;
  closeWindow: (id: string) => void;
  minimizeWindow: (id: string) => void;
  maximizeWindow: (id: string) => void;
  focusWindow: (id: string) => void;
}

const WindowContext = createContext<WindowContextType | null>(null);

export function useWindowManager() {
  const context = useContext(WindowContext);
  if (!context) throw new Error("useWindowManager must be used within WindowProvider");
  return context;
}

export function WindowProvider({ children }: { children: React.ReactNode }) {
  const [windows, setWindows] = useState<WindowInstance[]>([]);
  const [activeWindowId, setActiveWindowId] = useState<string | null>(null);
  const [nextZIndex, setNextZIndex] = useState(10);

  const focusWindow = (id: string) => {
    setActiveWindowId(id);
    setWindows((prev) =>
      prev.map((w) =>
        w.id === id ? { ...w, zIndex: nextZIndex, isMinimized: false } : w
      )
    );
    setNextZIndex((z) => z + 1);
  };

  const openWindow = (type: WindowType, title: string, fileId?: number) => {
    // Check if file is already open
    if (fileId) {
      const existing = windows.find((w) => w.fileId === fileId);
      if (existing) {
        focusWindow(existing.id);
        return;
      }
    }

    const newWindow: WindowInstance = {
      id: crypto.randomUUID(),
      type,
      title,
      fileId,
      isMinimized: false,
      isMaximized: false,
      zIndex: nextZIndex,
    };
    
    setWindows((prev) => [...prev, newWindow]);
    setNextZIndex((z) => z + 1);
    setActiveWindowId(newWindow.id);
  };

  const closeWindow = (id: string) => {
    setWindows((prev) => prev.filter((w) => w.id !== id));
    if (activeWindowId === id) {
      setActiveWindowId(null);
    }
  };

  const minimizeWindow = (id: string) => {
    setWindows((prev) =>
      prev.map((w) => (w.id === id ? { ...w, isMinimized: true } : w))
    );
    if (activeWindowId === id) setActiveWindowId(null);
  };

  const maximizeWindow = (id: string) => {
    setWindows((prev) =>
      prev.map((w) => (w.id === id ? { ...w, isMaximized: !w.isMaximized } : w))
    );
    focusWindow(id);
  };

  return (
    <WindowContext.Provider
      value={{
        windows,
        activeWindowId,
        openWindow,
        closeWindow,
        minimizeWindow,
        maximizeWindow,
        focusWindow,
      }}
    >
      {children}
    </WindowContext.Provider>
  );
}
