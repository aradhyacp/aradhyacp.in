"use client";

import { motion } from "motion/react";
import { cn } from "@/lib/utils";

interface SectionHeaderProps {
  className?: string;
  /** Id of the heading, so its section can name itself with aria-labelledby. */
  id?: string;
  wordmark: string;
}

/**
 * Standard section opener: the section wordmark in the black display cut.
 */
export default function SectionHeader({
  wordmark,
  className,
  id,
}: SectionHeaderProps) {
  return (
    <motion.div
      className={cn("mb-14 md:mb-20", className)}
      initial={{ opacity: 0, y: 24 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      viewport={{ margin: "-100px", once: true }}
      whileInView={{ opacity: 1, y: 0 }}
    >
      <h2 className="type-display text-[clamp(2.25rem,5vw,4.25rem)]" id={id}>
        {wordmark}
      </h2>
    </motion.div>
  );
}
