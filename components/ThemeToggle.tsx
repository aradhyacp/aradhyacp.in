"use client";

import { LucideMoon, LucideSun } from "lucide-react";
import { toggleThemeMode, useThemeMode } from "@/lib/use-theme-mode";

/**
 * Fixed light/dark switch. Styled as the inverse chip so it stays
 * visible over both sheet and beat sections.
 */
export default function ThemeToggle() {
  const mode = useThemeMode();

  return (
    <button
      aria-label={
        mode === "dark" ? "Switch to light mode" : "Switch to dark mode"
      }
      className="fixed top-5 right-5 z-[60] flex h-10 w-10 items-center justify-center rounded-full bg-onsheet text-sheet transition-colors hover:bg-signal"
      onClick={toggleThemeMode}
      type="button"
    >
      {mode === "dark" ? (
        <LucideSun className="h-4 w-4" />
      ) : (
        <LucideMoon className="h-4 w-4" />
      )}
    </button>
  );
}
