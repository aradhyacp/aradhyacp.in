import type Lenis from "lenis";

/**
 * The page-wide Lenis instance, shared with code outside React (the ⌘K
 * menu actions, the stamp dialog). It is null until SmoothScroll mounts.
 */
let instance: Lenis | null = null;
let locks = 0;
/** A scroll asked for while an overlay held the lock; it runs on release. */
let pending: (() => void) | null = null;

export function setLenis(lenis: Lenis | null): void {
  instance = lenis;
  if (locks > 0) {
    lenis?.stop();
  }
}

/**
 * Scrolls to an element, smoothly when Lenis is running. Called while an
 * overlay (the ⌘K menu) holds the scroll lock, it waits until the lock is
 * released, since a stopped Lenis ignores scrollTo.
 */
export function scrollToElement(element: HTMLElement): void {
  if (locks > 0) {
    pending = () => scrollToElement(element);
    return;
  }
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
      const run = pending;
      pending = null;
      run?.();
    }
  };
}

/** Scrolls back to the top of the page, smoothly when Lenis is running. */
export function scrollToTop(): void {
  if (locks > 0) {
    pending = scrollToTop;
    return;
  }
  if (instance) {
    instance.scrollTo(0);
    return;
  }
  const reduceMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;
  window.scrollTo({ behavior: reduceMotion ? "auto" : "smooth", top: 0 });
}
