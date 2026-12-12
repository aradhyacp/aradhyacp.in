"use client";

import { animate, useInView, useReducedMotion } from "motion/react";
import { useEffect, useRef } from "react";

interface CountUpProps {
  className?: string;
  decimals?: number;
  suffix?: string;
  value: number;
}

/**
 * Animates a numeral from 0 to its final value once, when it scrolls
 * into view. Shows the final value immediately under reduced motion.
 */
export default function CountUp({
  value,
  suffix = "",
  decimals = 0,
  className,
}: CountUpProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { margin: "-80px", once: true });
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    const node = ref.current;
    if (!(node && inView)) {
      return;
    }
    if (reducedMotion) {
      node.textContent = `${value.toFixed(decimals)}${suffix}`;
      return;
    }
    const controls = animate(0, value, {
      duration: 1.4,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (latest) => {
        node.textContent = `${latest.toFixed(decimals)}${suffix}`;
      },
    });
    return () => controls.stop();
  }, [inView, value, suffix, decimals, reducedMotion]);

  // The animated copy starts at 0 and is client-only, so expose the final
  // value as text for screen readers and crawlers.
  return (
    <>
      <span aria-hidden="true" className={className} ref={ref}>
        {`0${suffix}`}
      </span>
      <span className="sr-only">{`${value.toFixed(decimals)}${suffix}`}</span>
    </>
  );
}
