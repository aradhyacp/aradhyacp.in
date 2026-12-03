"use client";

import { motion } from "motion/react";
import CountUp from "@/components/ui/CountUp";
import IndexList from "@/components/ui/IndexList";
import SectionHeader from "@/components/ui/SectionHeader";

const stats = [
  { decimals: 2, label: "CGPA", suffix: "", value: 9.12 },
  { decimals: 0, label: "PRs Merged", suffix: "+", value: 50 },
  { decimals: 0, label: "Daily Users", suffix: "+", value: 500 },
  { decimals: 0, label: "OSS Projects", suffix: "", value: 4 },
];

const interests = [
  "AI agents and tool calling",
  "Backend systems and job pipelines",
  "Infrastructure and observability",
  "Developer tools",
  "Open source",
];

const workingStyle = [
  "Read the existing code before changing it",
  "Put deterministic checks around model output",
  "Design for failure: retries, idempotency, timeouts",
  "Ship with CI, docs, and monitoring in place",
  "Keep pull requests small and reviewable",
];

const fadeUp = {
  initial: { opacity: 0, y: 24 },
  transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] as const },
  viewport: { margin: "-100px", once: true },
  whileInView: { opacity: 1, y: 0 },
};

export default function About() {
  return (
    <section
      className="relative bg-sheet px-6 py-24 text-onsheet md:px-12 lg:px-20"
      data-zone="sheet"
      id="about"
    >
      <SectionHeader eyebrow="About" index="01" wordmark="About" />

      <div className="grid gap-12 lg:grid-cols-[auto_1fr] lg:gap-16">
        {/* Folio rail */}
        <div className="hidden flex-col items-center justify-between border-onsheet/15 border-r pr-6 lg:flex">
          <span aria-hidden="true" className="type-display text-2xl text-mark">
            *
          </span>
          <span
            className="type-label text-onsheet/60"
            style={{ writingMode: "vertical-rl" }}
          >
            About
          </span>
          <span
            className="type-label text-onsheet/40"
            style={{ writingMode: "vertical-rl" }}
          >
            [01-1]
          </span>
        </div>

        <div className="grid gap-16 lg:grid-cols-2 lg:gap-20">
          {/* Bio */}
          <motion.div {...fadeUp} className="space-y-6">
            <div className="flex items-center gap-4">
              <span className="type-label text-signal">[+] Background</span>
              <div className="hairline flex-1" />
            </div>

            <p className="text-lg text-onsheet/75 leading-relaxed">
              I&apos;m{" "}
              <strong className="highlight font-semibold">
                Tejpal Aradhya CP
              </strong>
              , a software engineer studying Computer Science at{" "}
              <strong className="font-semibold text-onsheet">
                Dayananda Sagar College of Engineering
              </strong>
              , Bengaluru.
            </p>

            <p className="text-lg text-onsheet/75 leading-relaxed">
              I work across the whole stack, and most of my time goes into AI
              systems: agents that call tools and query databases safely, the
              APIs and background jobs behind them, and the CI, deployment, and
              monitoring that keep them running. I also contribute to the
              open-source projects I depend on.
            </p>

            <p className="text-lg text-onsheet/75 leading-relaxed">
              I got into programming through CTF competitions, which is where I
              learned to read unfamiliar code quickly.
            </p>

            {/* Stats: numeral-forward, hairline-ruled grid */}
            <div className="grid grid-cols-2 border-onsheet/15 border-t sm:grid-cols-4 sm:divide-x sm:divide-onsheet/15">
              {stats.map((stat) => (
                <div
                  className="min-w-0 overflow-hidden px-4 py-6 text-center sm:px-8"
                  key={stat.label}
                >
                  <CountUp
                    className="type-thin block max-w-full text-5xl tabular-nums md:text-4xl"
                    decimals={stat.decimals}
                    suffix={stat.suffix}
                    value={stat.value}
                  />
                  <span className="type-label mt-2 block break-words text-center text-onsheet/50">
                    {stat.label}
                  </span>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Index lists */}
          <motion.div {...fadeUp} className="space-y-12">
            <div>
              <div className="mb-4 flex items-center gap-4">
                <span className="type-label text-signal">[+] Interests</span>
                <div className="hairline flex-1" />
              </div>
              <IndexList items={interests} />
            </div>

            <div>
              <div className="mb-4 flex items-center gap-4">
                <span className="type-label text-signal">[+] How I work</span>
                <div className="hairline flex-1" />
              </div>
              <IndexList items={workingStyle} />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
