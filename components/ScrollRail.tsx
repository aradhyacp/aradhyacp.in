"use client";

import { motion, useReducedMotion, useScroll, useSpring } from "motion/react";
import { type MouseEvent, useEffect, useState } from "react";
import { cn } from "@/lib/utils";

export interface RailSection {
  id: string;
  index: string;
  label: string;
}

interface ScrollRailProps {
  sections: RailSection[];
}

interface Tick extends RailSection {
  position: number;
}

/**
 * The site's signature mechanic: a scroll-progress line rendered as a
 * "commit line". A green fill tracks scroll position along a faint
 * track; each section is a contribution-cell tick that doubles as a
 * jump link; the current section's folio label runs rotated beside it.
 *
 * Every element inside declares [data-zone="sheet"|"beat"]; the rail
 * watches which zone crosses the viewport center and recolors itself
 * so it stays legible over light and dark backgrounds in both themes.
 * Collapses to a thin horizontal bar on mobile.
 */
export default function ScrollRail({ sections }: ScrollRailProps) {
  const [ticks, setTicks] = useState<Tick[]>([]);
  const [activeId, setActiveId] = useState(sections[0]?.id);
  const [zone, setZone] = useState<"sheet" | "beat">("sheet");
  const reducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, {
    damping: 30,
    restDelta: 0.001,
    stiffness: 120,
  });

  useEffect(() => {
    const measure = () => {
      const docHeight = document.documentElement.scrollHeight;
      if (docHeight === 0) {
        return;
      }
      const next: Tick[] = [];
      for (const section of sections) {
        const el = document.getElementById(section.id);
        if (el) {
          next.push({ ...section, position: el.offsetTop / docHeight });
        }
      }
      setTicks(next);
    };

    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(document.documentElement);
    return () => observer.disconnect();
  }, [sections]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            if (entry.target.id) {
              setActiveId(entry.target.id);
            }
            const zoneValue = entry.target.getAttribute("data-zone");
            if (zoneValue === "sheet" || zoneValue === "beat") {
              setZone(zoneValue);
            }
          }
        }
      },
      { rootMargin: "-48% 0px -48% 0px" }
    );
    for (const el of document.querySelectorAll("[data-zone]")) {
      observer.observe(el);
    }
    return () => observer.disconnect();
  }, []);

  const active = sections.find((section) => section.id === activeId);

  const handleTickClick = (event: MouseEvent<HTMLButtonElement>) => {
    const id = event.currentTarget.dataset.tickId;
    if (id) {
      jumpTo(id);
    }
  };

  const jumpTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({
      behavior: reducedMotion ? "auto" : "smooth",
    });
  };

  /* Ink & accent matched to whatever backdrop is under the rail. */
  const railInk = zone === "sheet" ? "var(--on-sheet)" : "var(--on-beat)";
  const railBg = zone === "sheet" ? "var(--sheet)" : "var(--beat)";
  const railAccent =
    zone === "sheet" ? "var(--signal-tone)" : "var(--signal-beat-tone)";

  return (
    <>
      {/* Mobile: horizontal bar pinned to the top */}
      <div
        className="fixed inset-x-0 top-0 z-50 h-0.5 lg:hidden"
        style={{
          backgroundColor: `color-mix(in srgb, ${railInk} 15%, transparent)`,
        }}
      >
        <motion.div
          className="h-full origin-left"
          style={{ backgroundColor: railAccent, scaleX: progress }}
        />
      </div>

      {/* Desktop: vertical commit line pinned to the left edge */}
      <div
        className="fixed top-0 bottom-0 left-0 z-50 hidden w-12 transition-colors duration-500 lg:block"
        style={{ color: railInk }}
      >
        <div className="absolute top-6 bottom-6 left-6 w-px bg-current opacity-25" />
        <motion.div
          className={cn(
            "absolute top-6 bottom-6 left-6 w-0.5 origin-top",
            !reducedMotion && "shadow-[0_0_12px_rgba(63,185,80,0.6)]"
          )}
          style={{ backgroundColor: railAccent, scaleY: progress }}
        />

        {/* Section ticks: contribution cells along the line */}
        {ticks.map((tick) => {
          const isActive = tick.id === activeId;
          return (
            <button
              aria-label={`Jump to ${tick.label}`}
              className="group absolute left-[24.5px] flex -translate-x-1/2 items-center"
              data-tick-id={tick.id}
              key={tick.id}
              onClick={handleTickClick}
              style={{
                top: `calc(1.5rem + (100% - 3rem) * ${tick.position})`,
              }}
              type="button"
            >
              <span
                className={cn(
                  "block h-2 w-2 rounded-[2px] transition-all duration-300",
                  isActive ? "scale-125" : "opacity-40 group-hover:opacity-100"
                )}
                style={{
                  backgroundColor: isActive ? railAccent : "currentColor",
                }}
              />
              <span
                className="type-label pointer-events-none absolute left-5 whitespace-nowrap rounded-sm px-2 py-1 opacity-0 transition-opacity duration-200 group-hover:opacity-100 group-focus-visible:opacity-100"
                style={{ backgroundColor: railInk, color: railBg }}
              >
                {tick.index} / {tick.label}
              </span>
            </button>
          );
        })}

        {/* Rotated folio label for the current section */}
        {active && (
          <div
            className="type-label absolute top-1/2 left-9 -translate-y-1/2 opacity-70"
            style={{ writingMode: "vertical-rl" }}
          >
            [{active.index}] — {active.label}
          </div>
        )}
      </div>
    </>
  );
}
