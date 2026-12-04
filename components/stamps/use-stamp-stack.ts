"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { type RefObject, useEffect } from "react";

/** Phones only, and only when motion is welcome. */
const STACK_QUERY =
  "(max-width: 639px) and (prefers-reduced-motion: no-preference)";

/** Scroll distance per stamp, as a share of the viewport height. */
const SCROLL_PER_STAMP = 0.9;

/**
 * Where each covered stamp settles in the pile, so the stamps underneath
 * peek out instead of lining up exactly.
 */
const PILE = [
  { rotation: -7, x: -12 },
  { rotation: 6, x: 10 },
  { rotation: -4, x: -6 },
  { rotation: 8, x: 12 },
  { rotation: -9, x: -10 },
] as const;

/**
 * Phones: pins the stamp stage for a stretch of scrolling. The first
 * stamp sits in the middle of the screen; each step of scrolling brings
 * the next stamp up from the bottom and lays it on top, and the one it
 * covers is turned aside into a loose pile, its printed text fading out so
 * it can't peek out from under the new stamp. Scrolling back up reverses it.
 *
 * `pinRef` is what stays on screen while pinned (defaults to the stage);
 * `stageRef` is the stamp stage; each `[data-stack-card]` inside it
 * is one stamp, all stacked in the same grid cell by CSS.
 */
export function useStampStack(
  stageRef: RefObject<HTMLElement | null>,
  pinRef?: RefObject<HTMLElement | null>
) {
  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) {
      return;
    }
    const pinned = pinRef?.current ?? stage;
    gsap.registerPlugin(ScrollTrigger);

    const mm = gsap.matchMedia();
    mm.add(STACK_QUERY, () => {
      const cards = gsap.utils.toArray<HTMLElement>("[data-stack-card]", stage);
      if (cards.length < 2) {
        return;
      }

      const timeline = gsap.timeline({
        defaults: { duration: 1 },
        scrollTrigger: {
          end: () =>
            `+=${(cards.length - 1) * window.innerHeight * SCROLL_PER_STAMP}`,
          invalidateOnRefresh: true,
          pin: true,
          scrub: 0.6,
          start: "top top",
          trigger: pinned,
        },
      });

      for (const [index, card] of cards.entries()) {
        if (index === 0) {
          continue;
        }
        const step = index - 1;
        const pile = PILE[step % PILE.length];
        timeline
          .fromTo(
            card,
            { y: () => window.innerHeight },
            { ease: "power2.out", y: 0 },
            step
          )
          .to(cards[step], { ease: "none", ...pile }, step)
          .to(
            cards[step].querySelectorAll("[data-stack-text]"),
            { autoAlpha: 0, duration: 0.4, ease: "none" },
            step
          );
      }
    });

    return () => mm.revert();
  }, [pinRef, stageRef]);
}
