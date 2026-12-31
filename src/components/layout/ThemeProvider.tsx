"use client";

import { createContext, useCallback, useContext, useSyncExternalStore } from "react";

interface ThemeContextValue {
  isLightMode: boolean;
  toggleLightMode: () => void;
}

const ThemeContext = createContext<ThemeContextValue>({
  isLightMode: false,
  toggleLightMode: () => {},
});

// Class di <html> adalah sumber kebenarannya: skrip inline di root layout
// memasangnya sebelum React berjalan. Server selalu merender tema gelap, jadi
// render pertama di browser harus ikut gelap. Kalau tidak, hydration gagal
// (React #418) dan class-nya ikut terhapus.
const listeners = new Set<() => void>();

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

const readTheme = () => document.documentElement.classList.contains("light-mode");
const readServerTheme = () => false;

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const isLightMode = useSyncExternalStore(subscribe, readTheme, readServerTheme);

  const toggleLightMode = useCallback(() => {
    const next = !readTheme();
    document.documentElement.classList.toggle("light-mode", next);
    try {
      localStorage.setItem("theme", next ? "light" : "dark");
    } catch {
      // Ignore quota / disabled-storage errors.
    }
    listeners.forEach((listener) => listener());
  }, []);

  return (
    <ThemeContext.Provider value={{ isLightMode, toggleLightMode }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme(): ThemeContextValue {
  return useContext(ThemeContext);
}
