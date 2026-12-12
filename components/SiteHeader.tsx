"use client";

import { IconMoon, IconSearch, IconSun } from "@tabler/icons-react";
import {
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
} from "motion/react";
import Image from "next/image";
import { useEffect, useState } from "react";
import { openCommandMenu } from "@/components/ui/command-menu";
import { HEADER_SECTION_IDS, LINKS, SECTIONS } from "@/lib/site";
import {
  toggleThemeMode,
  useSystemThemeSync,
  useThemeMode,
} from "@/lib/use-theme-mode";

/** Always show the header within this distance of the top of the page. */
const TOP_ZONE = 80;
/** Ignore scroll jitter smaller than this before hiding or showing. */
const SCROLL_THRESHOLD = 6;

const headerSections = HEADER_SECTION_IDS.map((id) =>
  SECTIONS.find((section) => section.id === id)
).filter((section) => section !== undefined);

const APPLE_PLATFORM = /Mac|iPhone|iPad/;

const handleSearchClick = () => openCommandMenu();

/** The ⌘ glyph, drawn so it matches the stroke icons around it. */
const CommandIcon = ({ className }: { className?: string }) => (
  <svg
    aria-hidden="true"
    className={className}
    fill="none"
    stroke="currentColor"
    strokeLinecap="round"
    strokeLinejoin="round"
    strokeWidth="1.5"
    viewBox="0 0 24 24"
  >
    <path d="M9 6V18" />
    <path d="M15 6V18" />
    <path d="M9 6C9 4.34315 7.65685 3 6 3C4.34315 3 3 4.34315 3 6C3 7.65685 4.34315 9 6 9H18C19.6569 9 21 7.65685 21 6C21 4.34315 19.6569 3 18 3C16.3431 3 15 4.34315 15 6" />
    <path d="M9 18C9 19.6569 7.65685 21 6 21C4.34315 21 3 19.6569 3 18C3 16.3431 4.34315 15 6 15H18C19.6569 15 21 16.3431 21 18C21 19.6569 19.6569 21 18 21C16.3431 21 15 19.6569 15 18" />
  </svg>
);

/** ⌘ on Apple platforms, Ctrl elsewhere. Defaults to ⌘ until mounted. */
const useModifierKey = () => {
  const [key, setKey] = useState("⌘");
  useEffect(() => {
    if (!APPLE_PLATFORM.test(navigator.userAgent)) {
      setKey("Ctrl");
    }
  }, []);
  return key;
};

const pill =
  "flex h-11 items-center rounded-full border border-onsheet/10 bg-sheet/80 backdrop-blur-md";
const solidButton =
  "flex h-11 items-center rounded-full bg-onsheet px-4 font-medium text-sheet text-sm transition-opacity sm:px-5 hover:opacity-85 focus-visible:outline-2 focus-visible:outline-signal focus-visible:outline-offset-2";

/**
 * Fixed site header. Slides away while scrolling down and returns as soon
 * as the reader scrolls up, so it never covers what they are reading.
 */
export default function SiteHeader() {
  const { scrollY } = useScroll();
  const reducedMotion = useReducedMotion();
  const [hidden, setHidden] = useState(false);
  const themeMode = useThemeMode();
  useSystemThemeSync();
  const modifierKey = useModifierKey();

  useMotionValueEvent(scrollY, "change", (latest) => {
    const previous = scrollY.getPrevious() ?? 0;
    if (latest < TOP_ZONE) {
      setHidden(false);
    } else if (latest > previous + SCROLL_THRESHOLD) {
      setHidden(true);
    } else if (latest < previous - SCROLL_THRESHOLD) {
      setHidden(false);
    }
  });

  const showHeader = () => setHidden(false);

  return (
    <motion.header
      animate={{ y: hidden ? "-130%" : "0%" }}
      className="pointer-events-none fixed inset-x-0 top-0 z-50 flex items-center justify-between gap-3 px-4 pt-4 md:px-7"
      initial={false}
      onFocusCapture={showHeader}
      transition={
        reducedMotion
          ? { duration: 0 }
          : { duration: 0.3, ease: [0.22, 1, 0.36, 1] }
      }
    >
      {/* Left: logo + a few section links */}
      <nav
        aria-label="Main"
        className={`${pill} pointer-events-auto gap-1 pr-2 pl-1.5 md:pr-4`}
      >
        <a
          aria-label="Tejpal Aradhya CP — back to top"
          className="flex h-8 w-8 shrink-0 overflow-hidden rounded-full"
          href="/#hero"
        >
          <Image
            alt=""
            className="h-full w-full object-cover"
            height={32}
            src="/pfp.webp"
            width={32}
          />
        </a>
        <ul className="hidden items-center md:flex">
          {headerSections.map((section) => (
            <li key={section.id}>
              <a
                className="rounded-full px-3 py-1.5 text-[15px] text-onsheet/80 transition-colors hover:text-onsheet"
                href={`/#${section.id}`}
              >
                {section.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      {/* Right: search, theme, resume, GitHub (not on phones) */}
      <div className="pointer-events-auto flex items-center gap-2">
        <button
          aria-keyshortcuts="Meta+K Control+K"
          aria-label="Search the site"
          className={`${pill} gap-2 px-3.5 text-onsheet/60 text-sm transition-colors hover:text-onsheet`}
          onClick={handleSearchClick}
          type="button"
        >
          <IconSearch aria-hidden="true" className="h-4 w-4" />
          <span className="hidden sm:inline">Search</span>
          <kbd className="ml-1 hidden items-center gap-1 rounded-md bg-onsheet/10 px-1.5 py-0.5 font-sans text-onsheet/60 text-sm sm:flex">
            {modifierKey === "⌘" ? (
              <CommandIcon className="h-3.5 w-3.5" />
            ) : (
              <span className="text-xs">Ctrl</span>
            )}
            K
          </kbd>
        </button>
        <button
          aria-label={
            themeMode === "dark"
              ? "Switch to light mode"
              : "Switch to dark mode"
          }
          className={`${pill} w-11 justify-center text-onsheet/70 transition-colors hover:text-onsheet`}
          onClick={toggleThemeMode}
          type="button"
        >
          {themeMode === "dark" ? (
            <IconSun aria-hidden="true" className="h-4 w-4" />
          ) : (
            <IconMoon aria-hidden="true" className="h-4 w-4" />
          )}
        </button>
        <a
          className={solidButton}
          href={LINKS.resume}
          rel="noopener noreferrer"
          target="_blank"
        >
          Resume
        </a>
        {/* Hidden on phones to keep the header uncluttered */}
        <a
          className={`${solidButton} max-sm:hidden`}
          href={LINKS.github}
          rel="noopener noreferrer"
          target="_blank"
        >
          GitHub
        </a>
      </div>
    </motion.header>
  );
}
