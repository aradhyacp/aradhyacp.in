"use client";

import "lenis/dist/lenis.css";
import type { LenisOptions } from "lenis";
import { ReactLenis, useLenis } from "lenis/react";
import { type ReactNode, useEffect } from "react";
import { setLenis } from "@/lib/smooth-scroll";

const OPTIONS: LenisOptions = {
  // Same-page links such as "/#about" glide instead of jumping.
  anchors: true,
  lerp: 0.1,
  // Clicking a link mid-glide stops the old momentum first.
  stopInertiaOnNavigate: true,
};

/** Shares the root instance with non-React code once Lenis has started. */
function LenisBridge() {
  const lenis = useLenis();
  useEffect(() => {
    if (!lenis) {
      return;
    }
    setLenis(lenis);
    return () => setLenis(null);
  }, [lenis]);
  return null;
}

/** Site-wide smooth scrolling. Lenis turns itself off for reduced motion. */
export default function SmoothScroll({ children }: { children: ReactNode }) {
  return (
    <ReactLenis options={OPTIONS} root>
      <LenisBridge />
      {children}
    </ReactLenis>
  );
}
