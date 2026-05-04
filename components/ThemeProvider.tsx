"use client";

import { createContext, useContext, useState, useEffect, ReactNode } from "react";
import { Theme, themes, defaultTheme } from "@/lib/themes";

interface ThemeContextType {
  theme: Theme;
  setTheme: (theme: Theme) => void;
}

const ThemeContext = createContext<ThemeContextType>({
  theme: defaultTheme,
  setTheme: () => {},
});

export function useTheme() {
  return useContext(ThemeContext);
}

export default function ThemeProvider({ children }: { children: ReactNode }) {
  const [theme, setThemeState] = useState<Theme>(defaultTheme);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const saved = localStorage.getItem("gitwrapped-theme");
    if (saved) {
      const found = themes.find((t) => t.id === saved);
      if (found) setThemeState(found);
    }
  }, []);

  const setTheme = (t: Theme) => {
    setThemeState(t);
    localStorage.setItem("gitwrapped-theme", t.id);
  };

  // Apply CSS variables
  useEffect(() => {
    const root = document.documentElement;
    root.style.setProperty("--gw-bg", theme.colors.bg);
    root.style.setProperty("--gw-surface", theme.colors.surface);
    root.style.setProperty("--gw-text", theme.colors.text);
    root.style.setProperty("--gw-text-muted", theme.colors.textMuted);
    root.style.setProperty("--gw-accent", theme.colors.accent);
    root.style.setProperty("--gw-accent2", theme.colors.accent2);
    root.style.setProperty("--gw-border", theme.colors.border);
    root.style.setProperty("--gw-card-bg", theme.colors.cardBg);
    root.style.setProperty("--gw-font-display", theme.fonts.display);
    root.style.setProperty("--gw-font-body", theme.fonts.body);
    root.style.setProperty("--gw-font-mono", theme.fonts.mono);
    root.style.setProperty("--gw-radius", theme.borderRadius);
    root.style.setProperty("--gw-shadow-card", theme.shadows.card);
    root.style.setProperty("--gw-shadow-button", theme.shadows.button);
  }, [theme]);

  if (!mounted) {
    return <div style={{ visibility: "hidden" }}>{children}</div>;
  }

  return (
    <ThemeContext.Provider value={{ theme, setTheme }}>
      <div
        data-theme={theme.id}
        style={{
          fontFamily: theme.fonts.body,
          background: theme.colors.bg,
          color: theme.colors.text,
          minHeight: "100vh",
          transition: "background 0.6s ease, color 0.4s ease",
        }}
      >
        {children}
      </div>
    </ThemeContext.Provider>
  );
}
