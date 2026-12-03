import type Lenis from "lenis";

/**
 * The page-wide Lenis instance, shared with code outside React (the ⌘K
 * menu actions, the stamp dialog). It is null until SmoothScroll mounts.
 */
let instance: Lenis | null = null;
let locks = 0;

export function setLenis(lenis: Lenis | null): void {
  instance = lenis;
  if (locks > 0) {
    lenis?.stop();
  }
}

/** Scrolls to an element, smoothly when Lenis is running. */
export function scrollToElement(element: HTMLElement): void {
  if (instance) {
    instance.scrollTo(element);
    return;
  }
  const reduceMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;
  element.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth" });
}

/**
 * Freezes page scrolling while an overlay is open. Returns a function that
 * releases the lock; the page scrolls again once every lock is released.
 * Overlays that scroll on their own need `data-lenis-prevent`.
 */
export function lockScroll(): () => void {
  const root = document.documentElement;
  locks += 1;
  if (locks === 1) {
    instance?.stop();
    root.style.overflow = "hidden";
  }
  let released = false;
  return () => {
    if (released) {
      return;
    }
    released = true;
    locks -= 1;
    if (locks === 0) {
      root.style.removeProperty("overflow");
      instance?.start();
    }
  };
}

/** Scrolls back to the top of the page, smoothly when Lenis is running. */
export function scrollToTop(): void {
  if (instance) {
    instance.scrollTo(0);
    return;
  }
  const reduceMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;
  window.scrollTo({ behavior: reduceMotion ? "auto" : "smooth", top: 0 });
}
