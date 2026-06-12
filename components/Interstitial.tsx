"use client";

import { motion } from "motion/react";

interface InterstitialProps {
  statement: string;
  subLabel: string;
}

const CurvedArrow = () => (
  <svg
    aria-hidden="true"
    className="h-16 w-16 animate-arrow-nudge text-mark md:h-24 md:w-24"
    fill="none"
    viewBox="0 0 96 96"
  >
    <path
      d="M8 48 C 30 46, 56 46, 80 48"
      stroke="currentColor"
      strokeLinecap="round"
      strokeWidth="3"
    />
    <path
      d="M60 22 C 70 32, 76 40, 82 48 C 76 56, 70 64, 60 74"
      stroke="currentColor"
      strokeLinecap="round"
      strokeWidth="3"
    />
  </svg>
);

/**
 * Full-bleed "beat" between sections: massive bottom-left type,
 * hand-drawn arrow top-right, per the reference "Branding." slide.
 * Renders dark on the light theme and light on the dark theme.
 */
export default function Interstitial({
  statement,
  subLabel,
}: InterstitialProps) {
  return (
    <section
      className="relative flex min-h-[60vh] flex-col justify-between overflow-hidden bg-beat px-6 py-14 text-onbeat md:min-h-[75vh] md:px-16 lg:px-24"
      data-zone="beat"
    >
      <div className="flex items-start justify-between">
        <span className="type-label text-onbeat/50">{subLabel}</span>
        <CurvedArrow />
      </div>
      <motion.h2
        className="type-display text-[clamp(3rem,10vw,9.5rem)]"
        initial={{ opacity: 0, y: 24 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        viewport={{ margin: "-100px", once: true }}
        whileInView={{ opacity: 1, y: 0 }}
      >
        {statement}
      </motion.h2>
    </section>
  );
}
