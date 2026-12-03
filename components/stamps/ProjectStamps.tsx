"use client";

import { IconArrowUpRight, IconX } from "@tabler/icons-react";
import {
  AnimatePresence,
  LayoutGroup,
  MotionConfig,
  motion,
  useReducedMotion,
} from "motion/react";
import {
  type CSSProperties,
  type KeyboardEvent,
  type MouseEvent,
  useCallback,
  useEffect,
  useRef,
  useState,
} from "react";
import { createPortal } from "react-dom";
import StampArt from "@/components/stamps/StampArt";

export interface StampProject {
  description: string;
  docs?: string;
  github: string;
  /** Stamp colour: drives the art, the title and the number. */
  ink: string;
  /** Year and month the project started, e.g. "2026-09". */
  issued: string;
  live?: string;
  name: string;
  npm?: string;
  /** Seed for the generated halftone art. */
  seed: number;
  /** Two short lines printed on the stub. */
  stampTitle: readonly [string, string];
  stats: string[];
  tagline: string;
  tech: string[];
}

/** How long the stub takes to tear before the stamp opens. */
const TEAR_MS = 420;
/** How long the stamp takes to shrink back before the stub returns. */
const RETURN_MS = 450;
/** Max vertical drop (px) and tilt (deg) at the ends of the arc. */
const ARC_DROP = 26;
const ARC_TILT = 5;
/** Small hand-placed tilts so the stamps don't look machine-aligned. */
const TURNS = [-1.9, 1.2, -0.8, 1.6, -1.3, 0.9];

const EASE = [0.22, 1, 0.36, 1] as const;

const pad = (value: number) => String(value).padStart(2, "0");

const arcStyle = (index: number, count: number): CSSProperties => {
  const middle = (count - 1) / 2;
  const t = middle === 0 ? 0 : (index - middle) / middle;
  return {
    "--arc-r": `${(t * ARC_TILT).toFixed(2)}deg`,
    "--arc-y": `${(t * t * ARC_DROP).toFixed(1)}px`,
  } as CSSProperties;
};

const inkStyle = (ink: string) => ({ "--ink": ink }) as CSSProperties;

function StubText({
  project,
  number,
}: {
  number: number;
  project: StampProject;
}) {
  return (
    <span className="flex h-full items-end justify-between gap-2 px-[9%] pt-[7%] pb-[9%] text-[var(--ink)]">
      <span className="flex min-w-0 flex-col items-start text-left">
        <span className="font-medium text-[4.2cqi] tabular-nums tracking-wide">
          {project.issued}
        </span>
        <span className="mt-[2cqi] font-serif text-[9cqi] italic leading-[0.95]">
          <span className="block">{project.stampTitle[0]}</span>
          <span className="block">{project.stampTitle[1]}</span>
        </span>
      </span>
      <span className="text-[13cqi] tabular-nums leading-none">
        {pad(number)}
      </span>
    </span>
  );
}

const FOCUSABLE =
  'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])';

function StampModal({
  number,
  onClose,
  project,
}: {
  number: number;
  onClose: () => void;
  project: StampProject;
}) {
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    closeRef.current?.focus({ preventScroll: true });
    const root = document.documentElement;
    const previous = root.style.overflow;
    root.style.overflow = "hidden";
    return () => {
      root.style.overflow = previous;
    };
  }, []);

  useEffect(() => {
    const onKeyDown = (event: globalThis.KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        onClose();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [onClose]);

  /** Keep Tab inside the dialog. */
  const trapFocus = useCallback((event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key !== "Tab" || !dialogRef.current) {
      return;
    }
    const items = [
      ...dialogRef.current.querySelectorAll<HTMLElement>(FOCUSABLE),
    ];
    const first = items.at(0);
    const last = items.at(-1);
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last?.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first?.focus();
    }
  }, []);

  const links = [
    { href: project.github, label: "GitHub" },
    { href: project.live, label: "Live" },
    { href: project.npm, label: "npm" },
    { href: project.docs, label: "Docs" },
  ].filter((link): link is { href: string; label: string } =>
    Boolean(link.href)
  );

  return createPortal(
    <div
      aria-labelledby="stamp-modal-title"
      aria-modal="true"
      className="fixed inset-0 z-[70] flex items-center justify-center p-4 md:p-8"
      data-open=""
      onKeyDown={trapFocus}
      ref={dialogRef}
      role="dialog"
    >
      {/* Liquid-glass backdrop: blurs and lightly tints the page behind. */}
      <motion.button
        animate={{ opacity: 1 }}
        aria-label="Close project"
        className="stamp-glass absolute inset-0 cursor-default"
        exit={{ opacity: 0 }}
        initial={{ opacity: 0 }}
        onClick={onClose}
        transition={{ duration: 0.3 }}
        type="button"
      />

      <div className="stamp-shadow relative w-full max-w-[880px]">
        <motion.div
          className="stamp-paper max-h-[86vh] overflow-y-auto overscroll-contain"
          layoutId={`stamp-${project.name}`}
          style={inkStyle(project.ink)}
          transition={{ duration: 0.5, ease: EASE }}
        >
          <div className="grid gap-6 p-[6%] md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] md:gap-10 md:p-10">
            <motion.div
              className="-rotate-[0.8deg] self-start"
              layoutId={`art-${project.name}`}
              transition={{ duration: 0.5, ease: EASE }}
            >
              <StampArt ink={project.ink} seed={project.seed} />
            </motion.div>

            <motion.div
              animate={{ opacity: 1, y: 0 }}
              className="flex min-w-0 flex-col text-onsheet"
              exit={{ opacity: 0, transition: { duration: 0.12 } }}
              initial={{ opacity: 0, y: 10 }}
              transition={{ delay: 0.28, duration: 0.4, ease: EASE }}
            >
              <div className="flex items-start justify-between gap-4 text-[var(--ink)]">
                <span className="font-medium text-xs tabular-nums tracking-wide">
                  {project.issued} · No. {pad(number)}
                </span>
                <button
                  className="-mt-1 -mr-1 flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-onsheet/60 transition-colors hover:bg-onsheet/5 hover:text-onsheet"
                  onClick={onClose}
                  ref={closeRef}
                  type="button"
                >
                  <IconX aria-hidden="true" className="h-4 w-4" />
                  <span className="sr-only">Close</span>
                </button>
              </div>

              <h3
                className="mt-2 break-words font-serif text-[clamp(2.5rem,6vw,4rem)] text-[var(--ink)] italic leading-none"
                id="stamp-modal-title"
              >
                {project.name}
              </h3>
              <p className="type-label mt-3 text-onsheet/60">
                {project.tagline}
              </p>

              <p className="mt-6 text-onsheet/80 leading-relaxed">
                {project.description}
              </p>

              <ul className="mt-6 grid grid-cols-1 gap-x-6 border-onsheet/10 border-t sm:grid-cols-2">
                {project.stats.map((stat) => (
                  <li
                    className="flex items-center gap-2.5 border-onsheet/10 border-b py-3 text-sm"
                    key={stat}
                  >
                    <span
                      aria-hidden="true"
                      className="h-2 w-2 shrink-0 bg-[var(--ink)]"
                    />
                    {stat}
                  </li>
                ))}
              </ul>

              <p className="type-label mt-5 text-onsheet/50">
                [{project.tech.join(" · ")}]
              </p>

              <div className="mt-7 flex flex-wrap gap-2">
                {links.map((link) => (
                  <a
                    className="flex h-10 items-center gap-1.5 rounded-full bg-onsheet px-4 font-medium text-sheet text-sm transition-opacity hover:opacity-85"
                    href={link.href}
                    key={link.label}
                    rel="noopener noreferrer"
                    target="_blank"
                  >
                    {link.label}
                    <IconArrowUpRight aria-hidden="true" className="h-4 w-4" />
                  </a>
                ))}
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </div>,
    document.body
  );
}

/**
 * Projects as a gently arched row of stamps. Pressing one tears off its
 * stub, then the stamp grows into a dialog with the full details.
 */
export default function ProjectStamps({
  projects,
}: {
  projects: StampProject[];
}) {
  const reducedMotion = useReducedMotion();
  const [tearing, setTearing] = useState<string | null>(null);
  const [open, setOpen] = useState<string | null>(null);
  const triggerRef = useRef<HTMLButtonElement | null>(null);
  const timer = useRef<number | undefined>(undefined);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  const handleOpen = useCallback(
    (event: MouseEvent<HTMLButtonElement>) => {
      const name = event.currentTarget.dataset.project;
      if (!name || tearing) {
        return;
      }
      triggerRef.current = event.currentTarget;
      setTearing(name);
      window.clearTimeout(timer.current);
      timer.current = window.setTimeout(
        () => setOpen(name),
        reducedMotion ? 0 : TEAR_MS
      );
    },
    [reducedMotion, tearing]
  );

  const handleClose = useCallback(() => {
    setOpen(null);
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(
      () => {
        setTearing(null);
        triggerRef.current?.focus({ preventScroll: true });
      },
      reducedMotion ? 0 : RETURN_MS
    );
  }, [reducedMotion]);

  const openIndex = projects.findIndex((project) => project.name === open);

  return (
    <MotionConfig reducedMotion="user">
      <LayoutGroup>
        <ul className="mx-auto grid max-w-6xl grid-cols-2 gap-x-5 gap-y-10 md:flex md:justify-center md:gap-7 md:pb-8">
          {projects.map((project, index) => {
            const isTearing = tearing === project.name;
            const isOpen = open === project.name;
            return (
              <li
                className="md:w-[min(240px,22vw)] md:[transform:translateY(var(--arc-y))_rotate(var(--arc-r))]"
                key={project.name}
                style={arcStyle(index, projects.length)}
              >
                <motion.button
                  aria-haspopup="dialog"
                  aria-label={`Open project: ${project.name}`}
                  className="stamp-shadow @container block w-full cursor-pointer rounded-sm text-left focus-visible:outline-2 focus-visible:outline-signal focus-visible:outline-offset-4"
                  data-project={project.name}
                  onClick={handleOpen}
                  style={{
                    ...inkStyle(project.ink),
                    rotate: TURNS[index % TURNS.length],
                  }}
                  transition={{ duration: 0.3, ease: EASE }}
                  type="button"
                  whileHover={tearing ? undefined : { rotate: 0, y: -6 }}
                >
                  {isOpen ? (
                    // Keeps the slot's size while the stamp is in the dialog.
                    <span className="block aspect-square w-full" />
                  ) : (
                    <motion.span
                      className="stamp-paper block p-[8%]"
                      layoutId={`stamp-${project.name}`}
                      transition={{ duration: 0.5, ease: EASE }}
                    >
                      <motion.span
                        className="block -rotate-[0.8deg]"
                        layoutId={`art-${project.name}`}
                        transition={{ duration: 0.5, ease: EASE }}
                      >
                        <StampArt ink={project.ink} seed={project.seed} />
                      </motion.span>
                    </motion.span>
                  )}

                  {/* Tear-off stub */}
                  <motion.span
                    animate={
                      isTearing
                        ? {
                            opacity: [1, 1, 0],
                            rotate: [0, -2.5, 14],
                            x: [0, 0, 14],
                            y: [0, -3, 64],
                          }
                        : { opacity: 1, rotate: 0, x: 0, y: 0 }
                    }
                    className="stamp-paper block aspect-[100/38] origin-top-left"
                    initial={false}
                    transition={
                      isTearing
                        ? {
                            duration: TEAR_MS / 1000,
                            ease: "easeIn",
                            times: [0, 0.25, 1],
                          }
                        : { delay: 0.1, duration: 0.3, ease: EASE }
                    }
                  >
                    <StubText number={index + 1} project={project} />
                  </motion.span>
                </motion.button>
              </li>
            );
          })}
        </ul>

        <AnimatePresence>
          {open && openIndex >= 0 ? (
            <StampModal
              key={open}
              number={openIndex + 1}
              onClose={handleClose}
              project={projects[openIndex]}
            />
          ) : null}
        </AnimatePresence>
      </LayoutGroup>
    </MotionConfig>
  );
}
