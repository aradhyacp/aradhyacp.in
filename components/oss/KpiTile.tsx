import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

/** 5×7 dot-matrix glyphs. "#" is a lit dot. */
const GLYPHS: Record<string, readonly string[]> = {
  ".": ["", "", "", "", "", "", "#"],
  "0": [" ### ", "#   #", "#  ##", "# # #", "##  #", "#   #", " ### "],
  "1": ["  #  ", " ##  ", "  #  ", "  #  ", "  #  ", "  #  ", " ### "],
  "2": [" ### ", "#   #", "    #", "   # ", "  #  ", " #   ", "#####"],
  "3": [" ### ", "#   #", "    #", "  ## ", "    #", "#   #", " ### "],
  "4": ["   # ", "  ## ", " # # ", "#  # ", "#####", "   # ", "   # "],
  "5": ["#####", "#    ", "#### ", "    #", "    #", "#   #", " ### "],
  "6": ["  ## ", " #   ", "#    ", "#### ", "#   #", "#   #", " ### "],
  "7": ["#####", "    #", "   # ", "  #  ", " #   ", " #   ", " #   "],
  "8": [" ### ", "#   #", "#   #", " ### ", "#   #", "#   #", " ### "],
  "9": [" ### ", "#   #", "#   #", " ####", "    #", "   # ", " ##  "],
  k: ["#    ", "#    ", "#  # ", "# #  ", "##   ", "# #  ", "#  # "],
};

const ROWS = 7;
const PITCH = 10;

interface Dot {
  key: string;
  order: number;
  x: number;
  y: number;
}

const layout = (text: string) => {
  const dots: Dot[] = [];
  let col = 0;
  for (const [index, char] of [...text.toLowerCase()].entries()) {
    const glyph = GLYPHS[char];
    if (!glyph) {
      continue;
    }
    const width = Math.max(1, ...glyph.map((row) => row.length));
    glyph.forEach((row, y) => {
      [...row].forEach((cell, x) => {
        if (cell === "#") {
          dots.push({
            key: `${index}-${x}-${y}`,
            order: col + x,
            x: (col + x) * PITCH + PITCH / 2,
            y: y * PITCH + PITCH / 2,
          });
        }
      });
    });
    col += width + 1;
  }
  return { dots, width: Math.max(1, col - 1) * PITCH };
};

/**
 * A number drawn in round dots. Dots light up left to right when `on`.
 * The height is fixed, so every figure uses the same dot size; long
 * figures grow wider and only shrink if the tile is too narrow.
 */
function DotNumber({ on, value }: { on: boolean; value: string }) {
  const { dots, width } = layout(value);
  return (
    <svg
      aria-label={value}
      className="block h-12 w-auto max-w-full xl:h-14"
      preserveAspectRatio="xMinYMid meet"
      role="img"
      viewBox={`0 0 ${width} ${ROWS * PITCH}`}
    >
      {dots.map((dot) => (
        <circle
          className="transition-opacity duration-300"
          cx={dot.x}
          cy={dot.y}
          fill="currentColor"
          key={dot.key}
          r={PITCH * 0.4}
          style={{
            opacity: on ? 1 : 0,
            transitionDelay: on ? `${250 + dot.order * 22}ms` : "0ms",
          }}
        />
      ))}
    </svg>
  );
}

interface KpiTileProps {
  /** One short line under the number. */
  caption: string;
  className?: string;
  /** Small mark shown before the label. */
  icon?: ReactNode;
  label: string;
  /** Lights the dots; they fade in left to right when this turns on. */
  on: boolean;
  value: string;
}

/** A single figure: what it is, the number in dots, and one line of context. */
export default function KpiTile({
  caption,
  className,
  icon,
  label,
  on,
  value,
}: KpiTileProps) {
  return (
    <div
      className={cn(
        "min-w-0 overflow-hidden rounded-2xl bg-[#0b0e0c] px-4 py-4 text-white",
        className
      )}
    >
      <p className="flex items-center gap-1.5 text-sm text-white/60">
        {icon ? <span className="text-[#e3b341]">{icon}</span> : null}
        {label}
      </p>
      <div className="mt-3 mb-2">
        <DotNumber on={on} value={value} />
      </div>
      <p className="text-sm text-white/60">{caption}</p>
    </div>
  );
}
