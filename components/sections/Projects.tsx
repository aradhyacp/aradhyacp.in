"use client";

import { motion } from "motion/react";
import ArrowPill from "@/components/ui/ArrowPill";
import SectionHeader from "@/components/ui/SectionHeader";

interface Project {
  description: string;
  github: string;
  live?: string;
  name: string;
  npm?: string;
  stats: string[];
  tagline: string;
  tech: string[];
}

const projects: Project[] = [
  {
    description:
      "Generates SVG/PNG wallpapers based on life progress, year progress, and goal tracking. Built with Cloudflare Workers and WebAssembly for high-performance image generation at the edge.",
    github: "https://github.com/aradhyacp/LifeGrid",
    live: "https://lifegrid-wallpapers.pages.dev",
    name: "LifeGrid",
    stats: ["500+ daily users", "65+ GitHub stars"],
    tagline: "Dynamic wallpaper engine",
    tech: ["Cloudflare Workers", "WebAssembly", "resvg-wasm", "TypeScript"],
  },
  {
    description:
      "Full-stack platform for detecting compromised data in breaches. Features search engine for breach data, real-time monitoring with cron jobs, and automated email alerts.",
    github: "https://github.com/aradhyacp/Leak-Disclosure",
    name: "Leak Disclosure",
    stats: ["Payments, auth & monitoring"],
    tagline: "Security SaaS platform",
    tech: ["Next.js", "Supabase", "Clerk", "Stripe"],
  },
  {
    description:
      "AI-assisted security pipeline that analyzes files, URLs, IPs, domains, and images through specialized microservices. Chains analysis across multiple passes and generates full DFIR-style reports with YARA rules, SIGMA rules, and MITRE ATT&CK mappings.",
    github: "https://github.com/aradhyacp/SecFlow",
    name: "SecFlow",
    stats: ["6 microservices, multi-pass", "24+ GitHub stars"],
    tagline: "Automated multi-pass threat analysis pipeline",
    tech: ["Python", "Flask", "Docker Compose", "React", "Groq"],
  },
  {
    description:
      "Zero-dependency TypeScript library for validating and parsing environment variables at startup. Automatic type inference, built-in validators for ports, URLs, booleans, enums, and clear startup error reporting.",
    github: "https://github.com/aradhyacp/ts-enverify",
    name: "ts-enverify",
    npm: "https://www.npmjs.com/package/ts-enverify",
    stats: ["350+ weekly downloads", "Zero dependencies"],
    tagline: "Type-safe environment validation",
    tech: ["TypeScript", "Node.js"],
  },
];

const fadeUp = {
  initial: { opacity: 0, y: 24 },
  transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] as const },
  viewport: { margin: "-100px", once: true },
  whileInView: { opacity: 1, y: 0 },
};

export default function Projects() {
  return (
    <section
      className="relative bg-sheet px-6 py-24 text-onsheet md:px-12 lg:px-20"
      data-zone="sheet"
      id="projects"
    >
      <SectionHeader eyebrow="Projects" index="04" wordmark="Work" />

      <motion.p
        {...fadeUp}
        className="type-statement -mt-8 mb-16 max-w-2xl text-xl md:mb-20 md:text-2xl"
      >
        Real projects with real users. Built from curiosity, not for a resume.
      </motion.p>

      <div className="flex flex-col">
        {projects.map((project, index) => (
          <motion.article
            {...fadeUp}
            className="group -mx-6 border-onsheet/15 border-t px-6 py-12 transition-colors duration-300 last:border-b hover:bg-signal/5 md:mx-0 md:px-4 md:py-14"
            key={project.name}
          >
            <div className="grid gap-8 lg:grid-cols-[minmax(0,6fr)_minmax(0,6fr)]">
              <div className="flex items-start gap-6">
                <span className="type-thin mt-1 text-3xl text-onsheet/40 tabular-nums md:text-4xl">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <div>
                  <h3 className="type-display break-words text-[clamp(2rem,5vw,4.5rem)] transition-transform duration-300 group-hover:translate-x-2">
                    {project.name}
                  </h3>
                  <p className="type-label mt-3 text-signal">
                    {project.tagline}
                  </p>
                </div>
              </div>

              <div className="lg:pt-2">
                <p className="text-onsheet/70 leading-relaxed">
                  {project.description}
                </p>

                <p className="type-label mt-5 text-onsheet/50">
                  [{project.tech.join(" · ")}]
                </p>

                <p className="mt-2 flex items-center gap-2 font-mono text-onsheet/60 text-sm">
                  {project.stats.map((stat, statIndex) => (
                    <span className="flex items-center gap-1" key={stat}>
                      {statIndex > 0 && <span aria-hidden="true">/</span>}

                      {stat.toLowerCase().includes("stars") && (
                        <svg
                          aria-label="GitHub stars"
                          className="fill-current"
                          height="16"
                          role="img"
                          viewBox="0 0 16 16"
                          width="16"
                        >
                          <path d="M8 .25a.75.75 0 0 1 .673.418l1.882 3.815 4.21.612a.75.75 0 0 1 .416 1.279l-3.046 2.97.719 4.192a.751.751 0 0 1-1.088.791L8 12.347l-3.766 1.98a.75.75 0 0 1-1.088-.79l.72-4.194L.818 6.374a.75.75 0 0 1 .416-1.28l4.21-.611L7.327.668A.75.75 0 0 1 8 .25Zm0 2.445L6.615 5.5a.75.75 0 0 1-.564.41l-3.097.45 2.24 2.184a.75.75 0 0 1 .216.664l-.528 3.084 2.769-1.456a.75.75 0 0 1 .698 0l2.77 1.456-.53-3.084a.75.75 0 0 1 .216-.664l2.24-2.183-3.096-.45a.75.75 0 0 1-.564-.41L8 2.694Z" />
                        </svg>
                      )}
                      {stat}
                    </span>
                  ))}
                </p>

                <div className="mt-6 flex flex-wrap gap-3">
                  <ArrowPill href={project.github} label="GitHub" />
                  {project.live && (
                    <ArrowPill href={project.live} label="Live demo" />
                  )}
                  {project.npm && <ArrowPill href={project.npm} label="npm" />}
                </div>
              </div>
            </div>
          </motion.article>
        ))}
      </div>

      <motion.div {...fadeUp} className="mt-14 flex justify-center">
        <ArrowPill
          className="px-8 py-3.5 text-base"
          href="/projects"
          label="See all projects"
        />
      </motion.div>
    </section>
  );
}
