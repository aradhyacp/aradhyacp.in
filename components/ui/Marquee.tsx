import { cn } from "@/lib/utils";

interface MarqueeProps {
  className?: string;
  itemClassName?: string;
  reverse?: boolean;
  seed?: string;
  speed?: string;
  words: string[];
}

/**
 * Seamless looping text band. Content is duplicated once so the
 * -50% translate loops without a visible seam.
 */
export function Marquee({
  words,
  className,
  itemClassName,
  reverse = false,
  speed = "40s",
  seed = "",
}: MarqueeProps) {
  const halves = ["a", "b"];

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
            {words.map((word) => (
              <span
                className={cn(
                  "flex items-center whitespace-nowrap",
                  itemClassName
                )}
                key={`${seed}-${half}-${word}`}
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
