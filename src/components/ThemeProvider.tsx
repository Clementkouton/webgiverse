"use client";

import { createContext, useCallback, useContext, useEffect, useState } from "react";

/* Provider de thème : bascule la classe `dark` sur <html>, persiste le choix
   dans localStorage ("webgiverse-theme") et expose l'état via useTheme().
   Le script anti-FOUC dans layout.tsx applique le thème avant hydratation.
   setTheme permet un choix explicite Clair/Sombre (carte « Préférences
   d'affichage » des paramètres du portail) en plus de toggleTheme (ThemeToggle). */

type Theme = "light" | "dark";

type ThemeContextValue = {
  theme: Theme;
  toggleTheme: () => void;
  setTheme: (theme: Theme) => void;
  mounted: boolean;
};

const ThemeContext = createContext<ThemeContextValue>({
  theme: "light",
  toggleTheme: () => {},
  setTheme: () => {},
  mounted: false,
});

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [theme, setThemeState] = useState<Theme>("light");
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    setThemeState(document.documentElement.classList.contains("dark") ? "dark" : "light");
  }, []);

  /* Applique les classes sur <html> et persiste — source unique de vérité :
     toggleTheme et setTheme ne font que changer l'état, c'est cet effet qui
     synchronise le DOM et localStorage (pas d'effet de bord dans les updaters). */
  useEffect(() => {
    if (!mounted) return;
    const root = document.documentElement;
    root.classList.toggle("dark", theme === "dark");
    root.classList.toggle("light", theme === "light");
    try {
      localStorage.setItem("webgiverse-theme", theme);
    } catch {
      // stockage indisponible : le thème reste actif pour la session
    }
  }, [theme, mounted]);

  const setTheme = useCallback((next: Theme) => {
    setThemeState(next);
  }, []);

  const toggleTheme = useCallback(() => {
    setThemeState((previous) => (previous === "dark" ? "light" : "dark"));
  }, []);

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme, setTheme, mounted }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme(): ThemeContextValue {
  return useContext(ThemeContext);
}
