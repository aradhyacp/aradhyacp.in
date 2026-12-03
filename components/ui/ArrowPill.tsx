"use client";

import { motion, useReducedMotion } from "motion/react";
import { useRef, useState } from "react";
import { cn } from "@/lib/utils";

interface ArrowPillProps {
  className?: string;
  download?: boolean;
  href: string;
  label: string;
  onDark?: boolean;
}

const MAGNET_STRENGTH = 0.18;
const MAGNET_LIMIT = 5;

const clamp = (value: number, limit: number) =>
  Math.min(limit, Math.max(-limit, value));

/**
 * The site-wide primary link style: fully rounded pill, dark fill,
 * trailing arrow. Subtly magnetic toward the cursor on hover.
 */
export default function ArrowPill({
  href,
  label,
  className,
  download,
  onDark = false,
}: ArrowPillProps) {
  const ref = useRef<HTMLAnchorElement>(null);
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const reducedMotion = useReducedMotion();

  const isExternal = href.startsWith("http");

  const handlePointerMove = (event: React.PointerEvent) => {
    if (reducedMotion || event.pointerType !== "mouse") {
      return;
    }
    const bounds = ref.current?.getBoundingClientRect();
    if (!bounds) {
      return;
    }
    const x = event.clientX - (bounds.left + bounds.width / 2);
    const y = event.clientY - (bounds.top + bounds.height / 2);
    setOffset({
      x: clamp(x * MAGNET_STRENGTH, MAGNET_LIMIT),
      y: clamp(y * MAGNET_STRENGTH, MAGNET_LIMIT),
    });
  };

  const resetOffset = () => setOffset({ x: 0, y: 0 });

  return (
    <motion.a
      animate={{ x: offset.x, y: offset.y }}
      className={cn(
        "group inline-flex items-center gap-2 rounded-full px-5 py-2.5 font-medium text-sm transition-colors duration-200",
        onDark
          ? "bg-onbeat text-beat hover:bg-signal-beat"
          : "bg-onsheet text-sheet hover:bg-signal",
        className
      )}
      download={download}
      href={href}
      onPointerLeave={resetOffset}
      onPointerMove={handlePointerMove}
      ref={ref}
      rel={isExternal ? "noopener noreferrer" : undefined}
      target={isExternal ? "_blank" : undefined}
      transition={{ damping: 25, stiffness: 300, type: "spring" }}
    >
      {label}
      <span
        aria-hidden="true"
        className="transition-transform duration-200 group-hover:translate-x-1"
      >
        →
      </span>
    </motion.a>
  );
}
