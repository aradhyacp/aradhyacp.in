"use client";

import { useEffect, useState } from "react";

export type ThemeMode = "light" | "dark";

/**
 * Reads the current theme from the <html> class and stays in sync with
 * toggles. Components that need mode-specific values (e.g. the GitHub
 * calendar color scheme) use this instead of duplicating theme state.
 */
export function useThemeMode(): ThemeMode {
  const [mode, setMode] = useState<ThemeMode>("light");

  useEffect(() => {
    const root = document.documentElement;
    const update = () =>
      setMode(root.classList.contains("dark") ? "dark" : "light");
    update();
    const observer = new MutationObserver(update);
    observer.observe(root, { attributeFilter: ["class"], attributes: true });
    return () => observer.disconnect();
  }, []);

  return mode;
}

export function toggleThemeMode() {
  const isDark = document.documentElement.classList.toggle("dark");
  try {
    localStorage.setItem("theme", isDark ? "dark" : "light");
  } catch {
    // Private browsing or blocked storage — the toggle still works for the session.
  }
}
