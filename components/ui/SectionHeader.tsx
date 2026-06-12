"use client";

import { motion } from "motion/react";
import { cn } from "@/lib/utils";

interface SectionHeaderProps {
  className?: string;
  eyebrow: string;
  index: string;
  wordmark: string;
}

/**
 * Standard section opener: bracketed folio eyebrow with a hairline,
 * then the section wordmark in the black display cut.
 */
export default function SectionHeader({
  index,
  eyebrow,
  wordmark,
  className,
}: SectionHeaderProps) {
  return (
    <motion.div
      className={cn("mb-14 md:mb-20", className)}
      initial={{ opacity: 0, y: 24 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      viewport={{ margin: "-100px", once: true }}
      whileInView={{ opacity: 1, y: 0 }}
    >
      <div className="mb-5 flex items-center gap-4">
        <span className="type-label text-signal">
          [{index}] / {eyebrow}
        </span>
        <div className="hairline flex-1" />
      </div>
      <h2 className="type-display text-[clamp(2.75rem,8vw,7.5rem)]">
        {wordmark}
      </h2>
    </motion.div>
  );
}
