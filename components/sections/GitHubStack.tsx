"use client";

import { AnimatePresence, motion } from "motion/react";
import Image from "next/image";
import { type MouseEvent, useEffect, useRef, useState } from "react";
import { GitHubCalendar } from "react-github-calendar";
import { TextMorph } from "torph/react";
import SectionHeader from "@/components/ui/SectionHeader";
import { useThemeMode } from "@/lib/use-theme-mode";
import { cn } from "@/lib/utils";

interface TechCategory {
  id: string;
  items: string[];
  label: string;
}

const techCategories: TechCategory[] = [
  {
    id: "ai",
    items: [
      "Agents and tool calling",
      "LLM integration",
      "LangGraph.js",
      "eve",
      "Vercel Chat SDK",
      "OpenRouter",
    ],
    label: "AI",
  },
  {
    id: "backend",
    items: [
      "Node.js",
      "Express",
      "Flask",
      "Trigger.dev",
      "Webhooks and REST APIs",
      "Payload CMS",
    ],
    label: "Backend",
  },
  {
    id: "infra",
    items: [
      "Docker",
      "Docker Compose",
      "GitHub Actions",
      "Cloudflare Workers",
      "Vercel",
      "AWS",
      "Azure",
      "Linux",
    ],
    label: "Infra",
  },
  {
    id: "observability",
    items: [
      "Grafana",
      "Loki",
      "Tempo",
      "Mimir",
      "Prometheus",
      "Sentry",
      "PostHog",
    ],
    label: "Observability",
  },
  {
    id: "data",
    items: ["PostgreSQL", "Supabase", "MongoDB"],
    label: "Data",
  },
  {
    id: "frontend",
    items: ["React", "Next.js", "Tailwind CSS"],
    label: "Frontend",
  },
  {
    id: "langs",
    items: ["TypeScript", "JavaScript", "Python", "Swift", "C++", "Bash"],
    label: "Languages",
  },
];

const iconGrid = [
  { name: "TypeScript", slug: "typescript/typescript-original" },
  { name: "Python", slug: "python/python-original" },
  { name: "Node.js", slug: "nodejs/nodejs-original" },
  { name: "Next.js", slug: "nextjs/nextjs-original" },
  { name: "PostgreSQL", slug: "postgresql/postgresql-original" },
  { name: "Docker", slug: "docker/docker-original" },
  { name: "Actions", slug: "githubactions/githubactions-original" },
  { name: "Cloudflare", slug: "cloudflare/cloudflare-original" },
  { name: "Prometheus", slug: "prometheus/prometheus-original" },
  { name: "Grafana", slug: "grafana/grafana-original" },
  { name: "Linux", slug: "linux/linux-original" },
  { name: "React", slug: "react/react-original" },
];

const commitFacts = [
  { label: "Merged pull requests", value: "50+" },
  { label: "Open-source projects", value: "04" },
  { label: "Maintainer of", value: "01" },
];

const calendarTheme = {
  dark: ["#1b241e", "#0e4429", "#006d32", "#26a641", "#39d353"],
  light: ["#e3e6da", "#b7dcba", "#7cc487", "#3fa05a", "#1a7f37"],
};

/**
 * Phone tab layout: a 12-column grid with four short labels on the top row
 * (3 columns each) and the three longer ones below (4 columns each).
 */
const MOBILE_TAB_CLASS: Record<string, string> = {
  ai: "order-1 col-span-3",
  backend: "order-2 col-span-3",
  data: "order-4 col-span-3",
  frontend: "order-6 col-span-4",
  infra: "order-3 col-span-3",
  langs: "order-7 col-span-4",
  observability: "order-5 col-span-4",
};

/** Stable keys per row position, so switching tabs morphs text in place. */
const STACK_ROW_KEYS = Array.from(
  { length: Math.max(...techCategories.map((cat) => cat.items.length)) },
  (_, index) => `row-${index}`
);

const fadeUp = {
  initial: { opacity: 0, y: 24 },
  transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] as const },
  viewport: { margin: "-100px", once: true },
  whileInView: { opacity: 1, y: 0 },
};

/** Weeks in a contribution year, plus one for a partial week at either end. */
const CALENDAR_WEEKS = 53;
const BLOCK_MARGIN = 4;
const MIN_BLOCK = 8;
const MAX_BLOCK = 20;

/**
 * Picks the largest block size that fits a full year of weeks in the
 * container, so the calendar never needs to scroll sideways: about 20px on
 * a large monitor, smaller on a laptop, and the minimum on phones (where
 * the strip may still scroll).
 */
const useFittedBlockSize = () => {
  const ref = useRef<HTMLDivElement>(null);
  const [blockSize, setBlockSize] = useState(14);

  useEffect(() => {
    const element = ref.current;
    if (!element) {
      return;
    }
    const observer = new ResizeObserver(([entry]) => {
      const width = entry?.contentRect.width ?? 0;
      const fitted = Math.floor(width / CALENDAR_WEEKS - BLOCK_MARGIN);
      setBlockSize(Math.min(MAX_BLOCK, Math.max(MIN_BLOCK, fitted)));
    });
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return { blockSize, ref };
};

export default function GitHubStack() {
  const [activeTab, setActiveTab] = useState("ai");
  const handleTabClick = (event: MouseEvent<HTMLButtonElement>) => {
    const id = event.currentTarget.dataset.tabId;
    if (id) {
      setActiveTab(id);
    }
  };
  const activeCategory = techCategories.find((cat) => cat.id === activeTab);
  const themeMode = useThemeMode();
  const [mounted, setMounted] = useState(false);
  const { blockSize, ref: calendarRef } = useFittedBlockSize();

  // Only render the calendar on the client to avoid SSR/client markup mismatch
  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <section
      aria-labelledby="stack-heading"
      className="relative bg-sheet px-6 py-24 text-onsheet md:px-12 lg:px-20"
      data-zone="sheet"
      id="stack"
    >
      <SectionHeader id="stack-heading" wordmark="GitHub" />

      {/* Contribution graph + commit facts filling the right side */}
      <motion.div {...fadeUp} className="mb-20 border border-onsheet/15">
        <div className="flex flex-wrap items-center justify-between gap-3 border-onsheet/15 border-b px-5 py-4">
          <span className="type-label">GitHub contributions</span>
          <a
            className="type-label group flex items-center gap-2 text-onsheet/60 transition-colors hover:text-signal"
            href="https://github.com/aradhyacp"
            rel="noopener noreferrer"
            target="_blank"
          >
            @aradhyacp
            <span
              aria-hidden="true"
              className="transition-transform group-hover:translate-x-1"
            >
              →
            </span>
          </a>
        </div>
        <div className="grid lg:grid-cols-[minmax(0,1fr)_220px]">
          <div
            className="no-scrollbar ml-6 overflow-x-auto p-5 md:p-8"
            ref={calendarRef}
          >
            <p className="sr-only">
              GitHub contribution calendar for aradhyacp. Profile:
              github.com/aradhyacp.
            </p>
            {mounted ? (
              <GitHubCalendar
                blockMargin={BLOCK_MARGIN}
                blockSize={blockSize}
                colorScheme={themeMode}
                fontSize={14}
                style={{
                  color: "color-mix(in srgb, var(--on-sheet) 70%, transparent)",
                }}
                theme={calendarTheme}
                username="aradhyacp"
              />
            ) : (
              <div aria-hidden className="h-44 w-full" />
            )}
          </div>
          <div className="flex flex-row justify-between border-onsheet/15 border-t lg:flex-col lg:border-t-0 lg:border-l">
            {commitFacts.map((fact, index) => (
              <div
                className={cn(
                  "flex-1 px-5 py-4 lg:py-5",
                  index > 0 &&
                    "border-onsheet/15 border-l lg:border-t lg:border-l-0"
                )}
                key={fact.label}
              >
                <span className="type-thin block text-3xl tabular-nums md:text-4xl">
                  {fact.value}
                </span>
                <span className="type-label mt-1 block text-onsheet/50">
                  {fact.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </motion.div>

      <div className="grid gap-16 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-20">
        {/* Left: statement + icon grid */}
        <motion.div {...fadeUp} className="space-y-8">
          <h3 className="type-statement text-2xl md:text-3xl">
            What I use to build, ship, and run software, from the model call to
            the dashboards that monitor it.
          </h3>

          <ul
            aria-label="Technologies I use"
            className="grid grid-cols-3 border-onsheet/15 border-t border-l sm:grid-cols-4"
          >
            {iconGrid.map((tech) => (
              <li
                className="group flex flex-col items-center gap-2 border-onsheet/15 border-r border-b p-4"
                key={tech.name}
              >
                <Image
                  alt={tech.name}
                  className="h-8 w-8 object-contain opacity-80 transition-opacity group-hover:opacity-100"
                  height={32}
                  src={`https://cdn.jsdelivr.net/gh/devicons/devicon/icons/${tech.slug}.svg`}
                  width={32}
                />
                <span className="font-mono text-[10px] text-onsheet/50 uppercase tracking-wider">
                  {tech.name}
                </span>
              </li>
            ))}
          </ul>
        </motion.div>

        {/* Right: category tabs + numbered index */}
        <motion.div {...fadeUp}>
          <div className="grid grid-cols-12 sm:flex sm:flex-wrap sm:gap-x-6 sm:gap-y-2 sm:border-onsheet/15 sm:border-b">
            {techCategories.map((category) => (
              <button
                className={cn(
                  "type-label relative border-onsheet/15 border-b py-3 text-left tracking-[0.1em] transition-colors sm:order-none sm:border-b-0 sm:pt-0 sm:tracking-[0.18em]",
                  MOBILE_TAB_CLASS[category.id],
                  activeTab === category.id
                    ? "text-onsheet"
                    : "text-onsheet/40 hover:text-onsheet/70"
                )}
                data-tab-id={category.id}
                key={category.id}
                onClick={handleTabClick}
                type="button"
              >
                {category.label}
                {activeTab === category.id && (
                  <motion.span
                    className="absolute right-0 bottom-[-1px] left-0 h-0.5 bg-signal"
                    layoutId="stack-tab-underline"
                    transition={{ bounce: 0.2, duration: 0.5, type: "spring" }}
                  />
                )}
              </button>
            ))}
          </div>

          {/* Rows stay put across tabs; only the names morph. */}
          <ol
            aria-label={`${activeCategory?.label ?? "Technology"} stack`}
            className="grid grid-cols-1 gap-x-10 sm:grid-cols-2"
          >
            <AnimatePresence initial={false}>
              {activeCategory?.items.map((tech, index) => (
                <motion.li
                  animate={{ opacity: 1 }}
                  className="flex items-baseline gap-4 border-onsheet/15 border-b py-3.5"
                  exit={{ opacity: 0 }}
                  initial={{ opacity: 0 }}
                  key={STACK_ROW_KEYS[index]}
                  transition={{ duration: 0.2 }}
                >
                  <span className="w-7 font-mono font-semibold text-signal text-sm tabular-nums">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span className="flex-1" />
                  <TextMorph
                    as="span"
                    className="text-right font-medium"
                    duration={450}
                  >
                    {tech}
                  </TextMorph>
                </motion.li>
              ))}
            </AnimatePresence>
          </ol>
        </motion.div>
      </div>
    </section>
  );
}
