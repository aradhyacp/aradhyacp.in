"use client";

import { motion } from "motion/react";
import CountUp from "@/components/ui/CountUp";
import IndexList from "@/components/ui/IndexList";
import SectionHeader from "@/components/ui/SectionHeader";

const stats = [
  { decimals: 2, label: "CGPA", suffix: "", value: 9.12 },
  { decimals: 0, label: "PRs Merged", suffix: "+", value: 50 },
  { decimals: 0, label: "Daily Users", suffix: "+", value: 500 },
  { decimals: 0, label: "CTF Wins", suffix: "+", value: 3 },
];

const interests = [
  "Web Dev",
  "AI Applications",
  "Developer Tools",
  "Security / CTF",
  "Open Source",
  "SaaS Products",
];

const workingStyle = [
  "Builds from genuine curiosity, not to pad a resume",
  "Contributes to OSS tools he actually uses",
  "Thinks in product + engineering, not just code",
  "Prefers small, fast-moving teams with ownership",
  "Cares deeply about what gets shipped",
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
              <span className="type-label text-signal">[+] A bit about me</span>
              <div className="hairline flex-1" />
            </div>

            <p className="text-lg text-onsheet/75 leading-relaxed">
              Hey, I&apos;m{" "}
              <strong className="highlight font-semibold">
                Tejpal Aradhya CP, a full-stack developer
              </strong>{" "}
              and Computer Science student at{" "}
              <strong className="font-semibold text-onsheet">
                Dayananda Sagar College of Engineering
              </strong>
              , Bengaluru. Most of my learning has come from building real
              projects, contributing to open source, and competing in CTF
              security competitions.
            </p>

            <p className="text-lg text-onsheet/75 leading-relaxed">
              I got into coding out of curiosity, then moved into security
              through CTFs — which trained me to read unfamiliar codebases fast
              and think in failure modes. From there, I moved into full-stack
              development and open source.
            </p>

            <p className="text-lg text-onsheet/75 leading-relaxed">
              I don&apos;t wait for permission to start building. My work is
              driven by curiosity about how real systems function end-to-end —
              building products from scratch, experimenting with APIs, and
              understanding how components interact in production.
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
                <span className="type-label text-signal">
                  [+] What I&apos;m into
                </span>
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
