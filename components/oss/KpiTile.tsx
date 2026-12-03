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

/** A number drawn in round dots. Dots light up left to right when `on`. */
function DotNumber({ on, value }: { on: boolean; value: string }) {
  const { dots, width } = layout(value);
  return (
    <svg
      aria-label={value}
      className="h-14 w-auto md:h-16"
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

/** A row of thin ticks with the first `filled` of them lit. */
export function TickBar({ filled, total }: { filled: number; total: number }) {
  return (
    <div aria-hidden="true" className="flex h-4 items-end gap-[3px]">
      {Array.from({ length: total }, (_, index) => (
        <span
          className={cn(
            "h-full w-[3px] rounded-full",
            index < filled ? "bg-white" : "bg-white/20"
          )}
          key={index}
        />
      ))}
    </div>
  );
}

/** Dots, one per pull request: solid if merged, hollow if not. */
export function PrDots({ merged, total }: { merged: number; total: number }) {
  return (
    <div aria-hidden="true" className="flex h-4 flex-wrap items-center gap-1.5">
      {Array.from({ length: total }, (_, index) => (
        <span
          className={cn(
            "h-2 w-2 rounded-full",
            index < merged ? "bg-white" : "border border-white/40"
          )}
          key={index}
        />
      ))}
    </div>
  );
}

interface KpiTileProps {
  /** Small visual under the number. */
  chart: ReactNode;
  icon: ReactNode;
  label: string;
  on: boolean;
  /** Left and right captions under the chart. */
  range: [string, string];
  subtitle: string;
  unit?: string;
  value: string;
}

/** Black tile with a dot-matrix figure, in the style of a watch complication. */
export default function KpiTile({
  chart,
  icon,
  label,
  on,
  range,
  subtitle,
  unit,
  value,
}: KpiTileProps) {
  return (
    <div className="flex flex-col rounded-[22px] bg-[#0b0e0c] p-5 text-white shadow-[0_10px_30px_rgba(0,0,0,0.25)]">
      <p className="font-medium text-xl leading-tight tracking-tight">
        {label}
      </p>
      <p className="text-white/50">{subtitle}</p>
      <div className="mt-4 flex items-start justify-between gap-3">
        <DotNumber on={on} value={value} />
        <div className="flex flex-col items-center gap-2 pt-1 text-white/80">
          <span className="[&>svg]:h-5 [&>svg]:w-5">{icon}</span>
          {unit ? <span className="text-sm">{unit}</span> : null}
        </div>
      </div>
      <div className="mt-5">{chart}</div>
      <div className="mt-1.5 flex justify-between text-sm text-white/50">
        <span>{range[0]}</span>
        <span>{range[1]}</span>
      </div>
    </div>
  );
}
