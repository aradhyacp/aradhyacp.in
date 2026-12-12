"use client";

import { IconBrandGithub } from "@tabler/icons-react";
import {
  ArrowUpRight,
  BookOpen,
  Boxes,
  Database,
  Globe,
  type LucideIcon,
  Package,
  Sparkles,
  Star,
  Users,
  Workflow,
  X,
} from "lucide-react";
import {
  AnimatePresence,
  LayoutGroup,
  MotionConfig,
  motion,
  useReducedMotion,
} from "motion/react";
import {
  type ComponentType,
  type CSSProperties,
  type KeyboardEvent,
  type MouseEvent,
  type RefObject,
  useCallback,
  useEffect,
  useRef,
  useState,
} from "react";
import { createPortal } from "react-dom";
import StampArt from "@/components/stamps/StampArt";
import { useStampStack } from "@/components/stamps/use-stamp-stack";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { lockScroll } from "@/lib/smooth-scroll";

export interface StampProject {
  description: string;
  docs?: string;
  github: string;
  /** Stamp colour: drives the art, the name and the number. */
  ink: string;
  live?: string;
  name: string;
  npm?: string;
  /** Seed for the generated halftone art. */
  seed: number;
  stats: string[];
  /** One-line description, printed on the stub and under the name. */
  tagline: string;
  tech: string[];
}

/** How long the stub takes to tear before the stamp opens. */
const TEAR_MS = 420;
/** How long the stamp takes to shrink back before the stub returns. */
const RETURN_MS = 450;
/** Max vertical drop (px) and tilt (deg) at the ends of the arc. */
const ARC_DROP = 26;
const ARC_TILT = 4;
/** Small hand-placed tilts so the stamps don't look machine-aligned. */
const TURNS = [-1.4, 0.9, -0.6, 1.2, -1, 0.7];

const EASE = [0.22, 1, 0.36, 1] as const;

const pad = (value: number) => String(value).padStart(2, "0");

/** Arc position and tilt, applied with plain CSS so text stays crisp. */
const slotStyle = (index: number, count: number, ink: string) => {
  const middle = (count - 1) / 2;
  const t = middle === 0 ? 0 : (index - middle) / middle;
  const turn = TURNS[index % TURNS.length];
  return {
    "--arc-r": `${(t * ARC_TILT + turn).toFixed(2)}deg`,
    "--arc-y": `${(t * t * ARC_DROP).toFixed(1)}px`,
    "--ink": ink,
    "--turn": `${turn}deg`,
  } as CSSProperties;
};

/** Picks an icon for a fact from its wording. */
const FACT_ICONS: [RegExp, LucideIcon][] = [
  [/star/i, Star],
  [/user/i, Users],
  [/npm/i, Package],
  [/docs/i, BookOpen],
  [/service/i, Boxes],
  [/sql|database/i, Database],
  [/pipeline|job|agent/i, Workflow],
];
const factIcon = (fact: string): LucideIcon =>
  FACT_ICONS.find(([pattern]) => pattern.test(fact))?.[1] ?? Sparkles;

interface StampLink {
  href: string;
  icon: ComponentType<{ "aria-hidden"?: boolean; className?: string }>;
  label: string;
}

const projectLinks = (project: StampProject): StampLink[] => {
  const candidates: [string | undefined, StampLink["icon"], string][] = [
    [project.github, IconBrandGithub, "GitHub"],
    [project.live, Globe, "Live"],
    [project.npm, Package, "npm"],
    [project.docs, BookOpen, "Docs"],
  ];
  return candidates.flatMap(([href, icon, label]) =>
    href ? [{ href, icon, label }] : []
  );
};

/** Picture with the project name and number printed underneath. */
function StampFace({
  number,
  project,
}: {
  number: number;
  project: StampProject;
}) {
  return (
    <>
      <motion.span
        className="block"
        layoutId={`art-${project.name}`}
        transition={{ duration: 0.5, ease: EASE }}
      >
        <StampArt
          ink={project.ink}
          label={`Halftone artwork for ${project.name}`}
          seed={project.seed}
        />
      </motion.span>
      <span
        className="mt-[6%] flex items-end justify-between gap-3 text-[var(--ink)]"
        data-stack-text
      >
        <span className="min-w-0 font-serif text-[11cqi] italic leading-[0.95]">
          {project.name}
        </span>
        <span className="text-[9cqi] tabular-nums leading-none">
          {pad(number)}
        </span>
      </span>
    </>
  );
}

/** Same footprint as the face, without shared-layout ids. */
function StampFacePlaceholder() {
  return (
    <>
      <span className="block aspect-square w-full" />
      <span className="mt-[6%] block text-[11cqi] leading-[0.95]">&nbsp;</span>
    </>
  );
}

function Stub({ project }: { project: StampProject }) {
  return (
    <span
      className="flex h-full items-center px-[8%] py-[6%] font-medium text-[5.6cqi] text-[var(--ink)] leading-snug"
      data-stack-text
    >
      {project.tagline}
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
    return lockScroll();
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

  return createPortal(
    <div
      aria-labelledby="stamp-modal-title"
      aria-modal="true"
      className="fixed inset-0 z-[70] flex items-center justify-center p-3 md:p-8"
      data-open=""
      onKeyDown={trapFocus}
      ref={dialogRef}
      role="dialog"
      style={{ "--ink": project.ink } as CSSProperties}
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

      <motion.div
        className="stamp-paper relative max-h-[92vh] w-full max-w-[1120px] overflow-y-auto overscroll-contain"
        data-lenis-prevent
        layoutId={`stamp-${project.name}`}
        transition={{ duration: 0.5, ease: EASE }}
      >
        <div className="grid gap-8 p-6 sm:p-10 md:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] md:gap-12 md:p-14">
          <motion.div
            className="self-start"
            layoutId={`art-${project.name}`}
            transition={{ duration: 0.5, ease: EASE }}
          >
            <StampArt
              ink={project.ink}
              label={`Halftone artwork for ${project.name}`}
              seed={project.seed}
            />
          </motion.div>

          <motion.div
            animate={{ opacity: 1, y: 0 }}
            className="flex min-w-0 flex-col text-onsheet"
            exit={{ opacity: 0, transition: { duration: 0.12 } }}
            initial={{ opacity: 0, y: 10 }}
            transition={{ delay: 0.28, duration: 0.4, ease: EASE }}
          >
            <div className="flex items-start justify-between gap-4">
              <h3
                className="min-w-0 break-words font-serif text-[clamp(2.75rem,6vw,4.5rem)] text-[var(--ink)] italic leading-[0.95]"
                id="stamp-modal-title"
              >
                {project.name}
              </h3>
              <div className="flex shrink-0 items-center gap-3">
                <span className="text-3xl text-[var(--ink)] tabular-nums leading-none">
                  {pad(number)}
                </span>
                <button
                  className="flex h-9 w-9 items-center justify-center rounded-full text-onsheet/60 transition-colors hover:bg-onsheet/5 hover:text-onsheet"
                  onClick={onClose}
                  ref={closeRef}
                  type="button"
                >
                  <X aria-hidden="true" className="h-5 w-5" />
                  <span className="sr-only">Close</span>
                </button>
              </div>
            </div>

            <p className="mt-3 text-lg text-onsheet/70">{project.tagline}</p>

            <p className="mt-6 text-[17px] text-onsheet/85 leading-relaxed">
              {project.description}
            </p>

            <ul className="mt-7 grid grid-cols-1 gap-x-8 border-onsheet/10 border-t sm:grid-cols-2">
              {project.stats.map((stat) => {
                const Icon = factIcon(stat);
                return (
                  <li
                    className="flex items-center gap-3 border-onsheet/10 border-b py-3.5"
                    key={stat}
                  >
                    <Icon
                      aria-hidden="true"
                      className="h-4 w-4 shrink-0 text-[var(--ink)]"
                    />
                    {stat}
                  </li>
                );
              })}
            </ul>

            <ul className="mt-6 flex flex-wrap gap-2">
              {project.tech.map((tech) => (
                <li
                  className="rounded-full border border-onsheet/15 px-3 py-1 text-onsheet/70 text-sm"
                  key={tech}
                >
                  {tech}
                </li>
              ))}
            </ul>

            <div className="mt-8 flex flex-wrap gap-2.5">
              {projectLinks(project).map(({ href, icon: Icon, label }) => (
                <a
                  className="flex h-11 items-center gap-2 rounded-full bg-onsheet px-5 font-medium text-sheet text-sm transition-opacity hover:opacity-85"
                  href={href}
                  key={label}
                  rel="noopener noreferrer"
                  target="_blank"
                >
                  <Icon aria-hidden className="h-4 w-4" />
                  {label}
                  <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
                </a>
              ))}
            </div>
          </motion.div>
        </div>
      </motion.div>
    </div>,
    document.body
  );
}

/**
 * Projects as a gently arched row of stamps. Pressing one tears off its
 * stub, then the stamp grows into a dialog with the full details.
 */
export default function ProjectStamps({
  pinRef,
  projects,
}: {
  /** Phones: the full-screen block to pin (header + stamps). Defaults to the stamp stage. */
  pinRef?: RefObject<HTMLElement | null>;
  projects: StampProject[];
}) {
  const reducedMotion = useReducedMotion();
  const [tearing, setTearing] = useState<string | null>(null);
  const [open, setOpen] = useState<string | null>(null);
  const triggerRef = useRef<HTMLButtonElement | null>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  useStampStack(stageRef, pinRef);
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
      <TooltipProvider delayDuration={250}>
        <LayoutGroup>
          {/*
            Phones (motion allowed): a full-screen stage that pins while
            the stamps stack up one at a time (see useStampStack). All
            stamps share one grid cell; the rest wait below the screen.
          */}
          <div
            className="max-sm:motion-safe:flex max-sm:motion-safe:h-full max-sm:motion-safe:items-center max-sm:motion-safe:justify-center max-sm:motion-safe:overflow-y-clip"
            ref={stageRef}
          >
            <ul className="mx-auto grid max-w-7xl grid-cols-1 justify-items-center gap-y-12 max-sm:motion-safe:w-full sm:grid-cols-2 sm:gap-x-8 lg:flex lg:justify-center lg:gap-8 lg:pb-8 max-sm:motion-safe:*:[grid-area:1/1]">
              {projects.map((project, index) => {
                const isTearing = tearing === project.name;
                const isOpen = open === project.name;
                return (
                  <li
                    className="w-full max-w-[320px] [transform:rotate(var(--turn))] max-sm:motion-safe:pointer-events-none max-sm:motion-safe:w-[min(100%,calc((100svh-16rem)*0.66))] lg:w-[min(300px,21vw)] lg:[transform:translateY(var(--arc-y))_rotate(var(--arc-r))]"
                    key={project.name}
                    style={slotStyle(index, projects.length, project.ink)}
                  >
                    {/*
                      Phones: every slot shares one grid cell and only this
                      card moves, so the slot itself lets taps through and
                      the card takes them; otherwise the last slot's empty
                      box would cover the stamp on screen.
                    */}
                    <div
                      className="max-sm:motion-safe:pointer-events-auto"
                      data-stack-card
                    >
                      <Tooltip open={isOpen || isTearing ? false : undefined}>
                        <TooltipTrigger asChild>
                          <button
                            aria-haspopup="dialog"
                            aria-label={`Open project: ${project.name}, ${project.tagline}`}
                            className="@container block w-full cursor-pointer text-left transition-transform duration-300 ease-out hover:-translate-y-1.5 focus-visible:outline-2 focus-visible:outline-signal focus-visible:outline-offset-4"
                            data-project={project.name}
                            onClick={handleOpen}
                            type="button"
                          >
                            {isOpen ? (
                              // Keeps the slot's size while the stamp is in the dialog.
                              <span className="block p-[8%]">
                                <StampFacePlaceholder />
                              </span>
                            ) : (
                              <motion.span
                                className="stamp-paper block p-[8%]"
                                layoutId={`stamp-${project.name}`}
                                transition={{ duration: 0.5, ease: EASE }}
                              >
                                <StampFace
                                  number={index + 1}
                                  project={project}
                                />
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
                              className="stamp-paper block aspect-[100/30] origin-top-left"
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
                              <Stub project={project} />
                            </motion.span>
                          </button>
                        </TooltipTrigger>
                        <TooltipContent
                          className="rounded-full bg-onsheet px-2.5 py-1 font-normal text-[11px] text-sheet tracking-wide"
                          side="top"
                          sideOffset={10}
                        >
                          Click to read more
                        </TooltipContent>
                      </Tooltip>
                    </div>
                  </li>
                );
              })}
            </ul>
          </div>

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
      </TooltipProvider>
    </MotionConfig>
  );
}
