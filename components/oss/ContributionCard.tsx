import type { CSSProperties, ReactNode } from "react";

/** Plates drawn back to front, so each one covers the one behind it. */
const PLATES = [3, 2, 1, 0] as const;

/**
 * A stack of thin plates leaning on each other, drawn as line art. On
 * hover the plates fan out a little.
 */
function LayeredBlocks() {
  return (
    <svg
      aria-hidden="true"
      className="h-full w-full"
      fill="none"
      viewBox="0 0 120 120"
    >
      {PLATES.map((i) => (
        <g
          className="transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] [transform:translate(calc(var(--i)*9px),calc(var(--i)*-5px))] group-hover:[transform:translate(calc(var(--i)*12px),calc(var(--i)*-7px))]"
          key={i}
          style={{ "--i": i } as CSSProperties}
          vectorEffect="non-scaling-stroke"
        >
          {/* Thickness: right edge, then bottom edge */}
          <path
            d="M44 32 L49 34.5 L73 85.5 L68 83 Z"
            fill="white"
            stroke="currentColor"
            strokeLinejoin="round"
            strokeWidth="1"
          />
          <path
            d="M40 93 L68 83 L73 85.5 L45 95.5 Z"
            fill="currentColor"
            stroke="currentColor"
            strokeLinejoin="round"
            strokeWidth="1"
          />
          {/* Face */}
          <path
            d="M16 42 L44 32 L68 83 L40 93 Z"
            fill="white"
            stroke="currentColor"
            strokeLinejoin="round"
            strokeWidth="1"
          />
        </g>
      ))}
    </svg>
  );
}

const corner =
  "absolute h-3 w-3 border-[#0b0e0c] transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]";

interface ContributionCardProps {
  children: ReactNode;
  title: string;
}

/**
 * Framed illustration beside a short summary. Hovering pushes the frame's
 * corner marks outward and sweeps a highlight across the text.
 */
export default function ContributionCard({
  children,
  title,
}: ContributionCardProps) {
  return (
    <div className="group flex flex-col gap-5 rounded-2xl border border-black/10 bg-white p-5 text-[#0b0e0c] sm:flex-row sm:items-center sm:gap-7">
      <div className="relative h-28 w-28 shrink-0 border border-black/15 p-2">
        <span
          className={`${corner} top-1 left-1 border-t-2 border-l-2 group-hover:-translate-x-2 group-hover:-translate-y-2`}
        />
        <span
          className={`${corner} top-1 right-1 border-t-2 border-r-2 group-hover:translate-x-2 group-hover:-translate-y-2`}
        />
        <span
          className={`${corner} bottom-1 left-1 border-b-2 border-l-2 group-hover:-translate-x-2 group-hover:translate-y-2`}
        />
        <span
          className={`${corner} right-1 bottom-1 border-r-2 border-b-2 group-hover:translate-x-2 group-hover:translate-y-2`}
        />
        <LayeredBlocks />
      </div>
      <div className="min-w-0">
        <p className="font-semibold text-xl tracking-tight">{title}</p>
        <p className="mt-2 text-[17px] text-black/70 leading-relaxed">
          <span className="bg-[length:0%_100%] bg-[linear-gradient(#3fb950,#3fb950)] bg-no-repeat transition-[background-size,color] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] [box-decoration-break:clone] group-hover:bg-[length:100%_100%] group-hover:text-[#0b0e0c]">
            {children}
          </span>
        </p>
      </div>
    </div>
  );
}
