"use client";

import { motion } from "motion/react";
import { useRef } from "react";
import ProjectStamps, {
  type StampProject,
} from "@/components/stamps/ProjectStamps";
import ArrowPill from "@/components/ui/ArrowPill";
import SectionHeader from "@/components/ui/SectionHeader";

export type Project = StampProject;

export const projects: Project[] = [
  {
    description:
      "An AI agent that researches companies on the web and qualifies them against an ideal customer profile. A Python scraper feeds Trigger.dev jobs with bounded concurrency, retries, and idempotent runs. Teams query the results in plain English through a SQL layer that is validated and executed in read-only transactions.",
    github: "https://github.com/aradhyacp/scoutly",
    ink: "#f5821f",
    live: "https://scoutly-web-fawn.vercel.app",
    name: "Scoutly",
    seed: 1109,
    stats: ["Agent + job pipeline", "Read-only text-to-SQL"],
    tagline: "AI prospecting agent",
    tech: [
      "TypeScript",
      "eve",
      "Trigger.dev",
      "Python",
      "PostgreSQL",
      "Next.js",
    ],
  },
  {
    description:
      "An LLM orchestrator built with LangGraph.js that routes files, URLs, domains, and images through Dockerized analyzer services, decides each next step from the previous results, and compiles everything into a single report.",
    github: "https://github.com/aradhyacp/SecFlow",
    ink: "#0d9df2",
    name: "SecFlow",
    seed: 2203,
    stats: ["6 services", "20+ GitHub stars"],
    tagline: "Multi-pass AI analysis pipeline",
    tech: ["TypeScript", "LangGraph.js", "Python", "Flask", "Docker Compose"],
  },
  {
    description:
      "Brings Zoom Team Chat to Vercel's Chat SDK. Verifies signed webhooks, converts Markdown to Zoom's format, and handles channels, DMs, and mentions. Released with Changesets and npm trusted publishing, with CI checks and a documentation site.",
    docs: "https://zoom-chat-adapter.vercel.app",
    github: "https://github.com/aradhyacp/zoom-chat-adapter",
    ink: "#2fbf71",
    name: "zoom-chat-adapter",
    npm: "https://www.npmjs.com/package/zoom-chat-adapter",
    seed: 3310,
    stats: ["Published on npm", "Listed in Chat SDK docs"],
    tagline: "Zoom Team Chat for Vercel's Chat SDK",
    tech: ["TypeScript", "Node.js", "GitHub Actions", "Changesets"],
  },
  {
    description:
      "Generates phone and desktop wallpapers that show your life, year, or goal progress. SVGs are rendered to PNG on Cloudflare Workers with resvg-wasm, and inputs are validated with Zod.",
    github: "https://github.com/aradhyacp/LifeGrid",
    ink: "#f2409a",
    live: "https://lifegrid-wallpapers.pages.dev",
    name: "LifeGrid",
    seed: 4401,
    stats: ["500+ daily users", "65+ GitHub stars"],
    tagline: "Dynamic wallpaper engine",
    tech: ["JavaScript", "Cloudflare Workers", "resvg-wasm", "Zod"],
  },
];

const fadeUp = {
  initial: { opacity: 0, y: 24 },
  transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] as const },
  viewport: { margin: "-100px", once: true },
  whileInView: { opacity: 1, y: 0 },
};

export default function Projects() {
  const pinRef = useRef<HTMLDivElement>(null);
  return (
    <section
      aria-labelledby="projects-heading"
      className="relative bg-sheet px-6 py-24 text-onsheet md:px-12 lg:px-20"
      data-zone="sheet"
      id="projects"
    >
      {/*
        Phones (motion allowed): the header, intro and stamps fill one
        screen, which stays pinned while the stamps stack up.
      */}
      <div
        className="max-sm:motion-safe:flex max-sm:motion-safe:h-[100svh] max-sm:motion-safe:flex-col max-sm:motion-safe:pt-20 max-sm:motion-safe:pb-6"
        ref={pinRef}
      >
        <SectionHeader
          className="max-sm:motion-safe:mb-3"
          id="projects-heading"
          wordmark="Projects"
        />

        <motion.p
          {...fadeUp}
          className="type-statement -mt-8 mb-16 max-w-2xl text-xl max-sm:motion-safe:mt-0 max-sm:motion-safe:mb-4 md:mb-20 md:text-2xl"
        >
          Selected projects. Open a stamp for the details.
        </motion.p>

        {/* Opacity only: a transform here would break the phone pin */}
        <motion.div
          className="max-sm:motion-safe:min-h-0 max-sm:motion-safe:flex-1"
          initial={{ opacity: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ margin: "-100px", once: true }}
          whileInView={{ opacity: 1 }}
        >
          <ProjectStamps pinRef={pinRef} projects={projects} />
        </motion.div>
      </div>

      <motion.div {...fadeUp} className="mt-16 flex justify-center">
        <ArrowPill
          className="px-8 py-3.5 text-base"
          href="/projects"
          label="See all projects"
        />
      </motion.div>
    </section>
  );
}
