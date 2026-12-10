"use client";

import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import { themes, type ThemeName } from "@/lib/themes";

type ThemeContextValue = {
  theme: ThemeName;
  setTheme: (name: ThemeName) => void;
  toggle: () => void;
};

const STORAGE_KEY = "tshair-theme";

const ThemeContext = createContext<ThemeContextValue | null>(null);

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [theme, setThemeState] = useState<ThemeName>("orange");

  useEffect(() => {
    try {
      const stored = window.localStorage.getItem(STORAGE_KEY);
      if (stored === "orange" || stored === "violet") setThemeState(stored);
    } catch {
      /* stockage indisponible */
    }
  }, []);

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    try {
      window.localStorage.setItem(STORAGE_KEY, theme);
    } catch {
      /* stockage indisponible */
    }
  }, [theme]);

  return (
    <ThemeContext.Provider
      value={{
        theme,
        setTheme: setThemeState,
        toggle: () => setThemeState((value) => (value === "orange" ? "violet" : "orange")),
      }}
    >
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const context = useContext(ThemeContext);
  if (!context) throw new Error("useTheme doit etre utilise dans un ThemeProvider");
  return context;
}

export const themeList = Object.entries(themes).map(([id, value]) => ({
  id: id as ThemeName,
  ...value,
}));
