import { cn } from "@/lib/utils";

interface MarqueeProps {
  className?: string;
  itemClassName?: string;
  /** Copies of `words` in each half. Raise it until one half is wider than the screen. */
  repeat?: number;
  reverse?: boolean;
  seed?: string;
  speed?: string;
  words: string[];
}

/**
 * Seamless looping text band. The track holds two identical halves and
 * slides by -50%, so each half must be at least as wide as the viewport,
 * or a gap shows before the loop restarts. `repeat` pads each half.
 */
export function Marquee({
  words,
  className,
  itemClassName,
  repeat = 2,
  reverse = false,
  speed = "40s",
  seed = "",
}: MarqueeProps) {
  const halves = ["a", "b"];
  const run = Array.from({ length: repeat }, (_, copy) =>
    words.map((word) => ({ key: `${copy}-${word}`, word }))
  ).flat();

  return (
    <div aria-hidden="true" className={cn("overflow-hidden", className)}>
      <div
        className={cn(
          "flex w-max items-center",
          reverse ? "animate-marquee-reverse" : "animate-marquee"
        )}
        style={{ animationDuration: speed }}
      >
        {halves.map((half) => (
          <div className="flex w-max items-center" key={`${seed}-${half}`}>
            {run.map(({ key, word }) => (
              <span
                className={cn(
                  "flex items-center whitespace-nowrap",
                  itemClassName
                )}
                key={`${seed}-${half}-${key}`}
              >
                {word}
                <span className="mx-4 opacity-40 md:mx-8">·</span>
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

interface GhostMarqueeProps {
  className?: string;
  reverse?: boolean;
  seed?: string;
  words: string[];
}

/**
 * Oversized, near-invisible marquee layer sitting behind foreground
 * content. Atmospheric only — never meant to be read closely.
 */
export function GhostMarquee({
  words,
  className,
  reverse,
  seed,
}: GhostMarqueeProps) {
  return (
    <Marquee
      className={cn(
        "pointer-events-none absolute inset-x-0 select-none",
        className
      )}
      itemClassName="type-display text-[18vw] opacity-[0.05]"
      reverse={reverse}
      seed={seed ?? className}
      speed="90s"
      words={words}
    />
  );
}
