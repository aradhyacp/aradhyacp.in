"use client";

import { AnimatePresence, motion } from "motion/react";
import Image from "next/image";
import { type MouseEvent, useEffect, useState } from "react";
import { GitHubCalendar } from "react-github-calendar";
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
    id: "frontend",
    items: [
      "React",
      "Next.js",
      "TypeScript",
      "JavaScript",
      "HTML5",
      "CSS3",
      "Tailwind CSS",
    ],
    label: "Frontend",
  },
  {
    id: "backend",
    items: [
      "Node.js",
      "Python",
      "Express",
      "FastAPI",
      "Django",
      "Flask",
      "PostgreSQL",
      "MongoDB",
      "Redis",
    ],
    label: "Backend",
  },
  {
    id: "aiml",
    items: [
      "TensorFlow",
      "PyTorch",
      "scikit-learn",
      "Pandas",
      "NumPy",
      "OpenCV",
      "Keras",
      "Hugging Face",
    ],
    label: "AI / ML",
  },
  {
    id: "devops",
    items: [
      "Docker",
      "Kubernetes",
      "Git",
      "GitHub Actions",
      "AWS",
      "Cloudflare",
      "Vercel",
      "Railway",
    ],
    label: "DevOps",
  },
  {
    id: "langs",
    items: ["TypeScript", "JavaScript", "Python", "Rust", "C++", "SQL"],
    label: "Langs",
  },
  {
    id: "data",
    items: [
      "PostgreSQL",
      "MongoDB",
      "Redis",
      "MySQL",
      "Prisma",
      "GraphQL",
      "REST APIs",
    ],
    label: "Data",
  },
];

const iconGrid = [
  { name: "React", slug: "react/react-original" },
  { name: "Next.js", slug: "nextjs/nextjs-original" },
  { name: "TypeScript", slug: "typescript/typescript-original" },
  { name: "Node.js", slug: "nodejs/nodejs-original" },
  { name: "Tailwind", slug: "tailwindcss/tailwindcss-original" },
  { name: "Docker", slug: "docker/docker-original" },
  { name: "Git", slug: "git/git-original" },
  { name: "GitHub", slug: "github/github-original" },
  { name: "Python", slug: "python/python-original" },
  { name: "PostgreSQL", slug: "postgresql/postgresql-original" },
  { name: "Cloudflare", slug: "cloudflare/cloudflare-original" },
  { name: "VS Code", slug: "vscode/vscode-original" },
];

const commitFacts = [
  { label: "PRs merged upstream", value: "50+" },
  { label: "OSS repos contributed", value: "03" },
  { label: "Repo maintained", value: "01" },
];

const calendarTheme = {
  dark: ["#1b241e", "#0e4429", "#006d32", "#26a641", "#39d353"],
  light: ["#e3e6da", "#b7dcba", "#7cc487", "#3fa05a", "#1a7f37"],
};

const fadeUp = {
  initial: { opacity: 0, y: 24 },
  transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] as const },
  viewport: { margin: "-100px", once: true },
  whileInView: { opacity: 1, y: 0 },
};

export default function GitHubStack() {
  const [activeTab, setActiveTab] = useState("frontend");
  const handleTabClick = (event: MouseEvent<HTMLButtonElement>) => {
    const id = event.currentTarget.dataset.tabId;
    if (id) {
      setActiveTab(id);
    }
  };
  const activeCategory = techCategories.find((cat) => cat.id === activeTab);
  const themeMode = useThemeMode();
  const [mounted, setMounted] = useState(false);

  // Only render the calendar on the client to avoid SSR/client markup mismatch
  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <section
      className="relative bg-sheet px-6 py-24 text-onsheet md:px-12 lg:px-20"
      data-zone="sheet"
      id="stack"
    >
      <SectionHeader eyebrow="GitHub & Stack" index="02" wordmark="Commits" />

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
          <div className="no-scrollbar ml-6 overflow-x-auto p-5 md:p-8">
            {mounted ? (
              <GitHubCalendar
                blockMargin={4}
                blockSize={14}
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
            I constantly explore new technologies to find the best tools for
            solving real problems — scalable web architecture, security tooling,
            and ML pipelines.
          </h3>

          <div className="grid grid-cols-3 border-onsheet/15 border-t border-l sm:grid-cols-4">
            {iconGrid.map((tech) => (
              <div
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
              </div>
            ))}
          </div>
        </motion.div>

        {/* Right: category tabs + numbered index */}
        <motion.div {...fadeUp}>
          <div className="flex flex-wrap gap-x-6 gap-y-2 border-onsheet/15 border-b">
            {techCategories.map((category) => (
              <button
                className={cn(
                  "type-label relative pb-3 transition-colors",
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

          <AnimatePresence mode="wait">
            <motion.ol
              animate={{ opacity: 1, y: 0 }}
              className="grid grid-cols-1 gap-x-10 sm:grid-cols-2"
              exit={{ opacity: 0, y: -8 }}
              initial={{ opacity: 0, y: 8 }}
              key={activeTab}
              transition={{ duration: 0.25 }}
            >
              {activeCategory?.items.map((tech, index) => (
                <li
                  className="flex items-baseline gap-4 border-onsheet/15 border-b py-3.5"
                  key={tech}
                >
                  <span className="w-7 font-mono font-semibold text-signal text-sm tabular-nums">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span className="flex-1" />
                  <span className="text-right font-medium">{tech}</span>
                </li>
              ))}
            </motion.ol>
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
