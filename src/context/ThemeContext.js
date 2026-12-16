import React, { createContext, useContext, useEffect, useMemo, useState } from "react";

const STORAGE_KEY = "portfolio-theme";

const ThemeContext = createContext({ theme: "dark", toggleTheme: () => {} });

/** A visitor's own choice wins; otherwise follow the OS light preference, or open on the blue (dark) theme. */
export function initialTheme() {
  try {
    const stored = window.localStorage.getItem(STORAGE_KEY);
    if (stored === "light" || stored === "dark") return stored;
    if (typeof window.matchMedia === "function" && window.matchMedia("(prefers-color-scheme: light)").matches) return "light";
  } catch {
    /* storage unavailable */
  }
  return "dark";
}

export function ThemeProvider({ children }) {
  const [theme, setTheme] = useState(initialTheme);
  // Only an explicit click is remembered: until then the site opens on the blue theme.
  const [chosen, setChosen] = useState(false);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute("content", theme === "dark" ? "#083e66" : "#ffffff");
    if (!chosen) return;
    try {
      window.localStorage.setItem(STORAGE_KEY, theme);
    } catch {
      /* storage unavailable */
    }
  }, [theme, chosen]);

  const value = useMemo(
    () => ({
      theme,
      toggleTheme: () => {
        setChosen(true);
        setTheme((prev) => (prev === "dark" ? "light" : "dark"));
      },
    }),
    [theme],
  );

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

export function useTheme() {
  return useContext(ThemeContext);
}
