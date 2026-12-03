"use client";

import { useId } from "react";
import { cn } from "@/lib/utils";

/** Pixel grid unit in CSS px. Every shape snaps to this grid. */
const UNIT = 6;
/** Rows in the band: one weave row above and below the 5-row motifs. */
const ROWS = 7;
/** Each motif is 5 units wide, followed by a 1-unit gap. */
const MOTIF_PITCH = 6;
const HEIGHT = ROWS * UNIT;

/**
 * B = diamond of bars, D = diamond of dots. A fixed, irregular order so
 * the band reads as woven rather than as a regular stripe.
 */
const SEQUENCE = "BDBBDBDDBBDBBDDBDBBDBDDB";
const TILE_WIDTH = SEQUENCE.length * MOTIF_PITCH * UNIT;

type Cell = readonly [col: number, row: number, span: number];

/** Cells per motif as [column, row, horizontal span], within a 5x5 box. */
const MOTIFS: Record<"B" | "D", readonly Cell[]> = {
  B: [
    [2, 1, 1],
    [1, 2, 3],
    [0, 3, 5],
    [1, 4, 3],
    [2, 5, 1],
  ],
  D: [
    [2, 1, 1],
    [1, 2, 1],
    [3, 2, 1],
    [0, 3, 1],
    [2, 3, 1],
    [4, 3, 1],
    [1, 4, 1],
    [3, 4, 1],
    [2, 5, 1],
  ],
};

const motifRects = [...SEQUENCE].flatMap((kind, index) =>
  MOTIFS[kind as "B" | "D"].map(([col, row, span]) => ({
    height: UNIT - 2,
    key: `${index}-${col}-${row}`,
    width: span * UNIT - 2,
    x: (index * MOTIF_PITCH + col) * UNIT + 1,
    y: row * UNIT + 1,
  }))
);

interface PatternDividerProps {
  className?: string;
}

/**
 * Decorative woven band for separating major sections. Use sparingly:
 * it is meant for a couple of real breaks on the page, not every section.
 */
export default function PatternDivider({ className }: PatternDividerProps) {
  const id = useId();
  const weaveId = `${id}-weave`;
  const motifsId = `${id}-motifs`;

  return (
    <div
      aria-hidden="true"
      className={cn(
        // White bars above and below stay white in both themes.
        "w-full border-white border-y-2 bg-divider",
        className
      )}
    >
      <svg
        aria-hidden="true"
        className="block"
        height={HEIGHT}
        shapeRendering="crispEdges"
        width="100%"
      >
        <defs>
          {/* Basket weave: dashes and ticks alternating in a checkerboard. */}
          <pattern
            height={UNIT * 2}
            id={weaveId}
            patternUnits="userSpaceOnUse"
            width={UNIT * 2}
          >
            <g className="fill-divider-weave">
              <rect height={2} width={4} x={1} y={2} />
              <rect height={4} width={2} x={UNIT + 2} y={1} />
              <rect height={4} width={2} x={2} y={UNIT + 1} />
              <rect height={2} width={4} x={UNIT + 1} y={UNIT + 2} />
            </g>
          </pattern>
          <pattern
            height={HEIGHT}
            id={motifsId}
            patternUnits="userSpaceOnUse"
            width={TILE_WIDTH}
          >
            <g className="fill-divider-motif">
              {motifRects.map(({ key, ...rect }) => (
                <rect key={key} {...rect} />
              ))}
            </g>
          </pattern>
        </defs>
        <rect fill={`url(#${weaveId})`} height="100%" width="100%" />
        <rect fill={`url(#${motifsId})`} height="100%" width="100%" />
      </svg>
    </div>
  );
}
