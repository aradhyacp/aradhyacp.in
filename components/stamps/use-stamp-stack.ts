"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { type RefObject, useEffect } from "react";

/** Phones only, and only when motion is welcome. */
const STACK_QUERY =
  "(max-width: 639px) and (prefers-reduced-motion: no-preference)";

/** How far a covered stamp shrinks and dims once the next one lands on it. */
const COVERED_SCALE = 0.9;
const COVERED_BRIGHTNESS = 0.82;

/**
 * Phones: the stamps are sticky (see the list's classes), so each one
 * slides up over the one before. This scrubs the covered stamp back a
 * little as the next one arrives, so the pile reads as depth.
 *
 * Each `[data-stack-item]` in the list is a sticky slot; its
 * `[data-stack-card]` child is what gets scaled.
 */
export function useStampStack(listRef: RefObject<HTMLElement | null>) {
  useEffect(() => {
    const list = listRef.current;
    if (!list) {
      return;
    }
    gsap.registerPlugin(ScrollTrigger);

    const mm = gsap.matchMedia();
    mm.add(STACK_QUERY, () => {
      const slots = gsap.utils.toArray<HTMLElement>("[data-stack-item]", list);
      for (const [index, slot] of slots.entries()) {
        const next = slots[index + 1];
        const card = slot.querySelector<HTMLElement>("[data-stack-card]");
        if (!(next && card)) {
          continue;
        }
        gsap.fromTo(
          card,
          { filter: "brightness(1)", scale: 1 },
          {
            ease: "none",
            filter: `brightness(${COVERED_BRIGHTNESS})`,
            scale: COVERED_SCALE,
            scrollTrigger: {
              end: () => `top ${getComputedStyle(next).top}`,
              scrub: true,
              start: "top bottom",
              trigger: next,
            },
            transformOrigin: "50% 0%",
          }
        );
      }
    });

    return () => mm.revert();
  }, [listRef]);
}
