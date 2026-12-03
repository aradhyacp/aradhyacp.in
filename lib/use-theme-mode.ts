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

/** sessionStorage key for a manual toggle; it lasts for this visit only. */
export const THEME_OVERRIDE_KEY = "theme-override";
const DARK_QUERY = "(prefers-color-scheme: dark)";

const setDark = (dark: boolean) =>
  document.documentElement.classList.toggle("dark", dark);

/**
 * Flips the theme for this visit. The next visit follows the system again,
 * and so does this one if the system theme changes.
 */
export function toggleThemeMode() {
  const isDark = document.documentElement.classList.toggle("dark");
  try {
    sessionStorage.setItem(THEME_OVERRIDE_KEY, isDark ? "dark" : "light");
  } catch {
    // Storage blocked: the toggle still applies until the page reloads.
  }
}

/**
 * Keeps the page in step with the system theme while it is open. A change
 * in system settings wins over a manual toggle made earlier in the visit.
 * Light is the default when the system states no preference.
 */
export function useSystemThemeSync() {
  useEffect(() => {
    const query = window.matchMedia(DARK_QUERY);
    const onChange = (event: MediaQueryListEvent) => {
      try {
        sessionStorage.removeItem(THEME_OVERRIDE_KEY);
      } catch {
        // Nothing stored to clear.
      }
      setDark(event.matches);
    };
    query.addEventListener("change", onChange);
    return () => query.removeEventListener("change", onChange);
  }, []);
}
