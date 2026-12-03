"use client";

import { motion } from "motion/react";
import ArrowPill from "@/components/ui/ArrowPill";
import CountUp from "@/components/ui/CountUp";
import HandStar from "@/components/ui/HandStar";
import { GhostMarquee } from "@/components/ui/Marquee";
import SectionHeader from "@/components/ui/SectionHeader";

interface Contribution {
  description: string;
  ghostWords: string[];
  org: string;
  prs: string[];
  prUrl: string;
  repo: string;
  role: string;
  stars: number;
  url: string;
}

const contributions: Contribution[] = [
  {
    description:
      "Drop-in replacement for react-markdown designed for AI-powered streaming. Powers Vercel's AI Elements.",
    ghostWords: ["REACT", "TYPESCRIPT", "MARKDOWN", "STREAMING"],
    org: "Vercel",
    prs: [
      "Fixed streaming of custom markdown input in PlaygroundEditor",
      "Fixed wide Mermaid diagrams rendering with extremely small text",
      "Enhanced CSV export with configurable separator support and tests",
    ],
    prUrl:
      "https://github.com/vercel/streamdown/issues?q=is%3Apr%20author%3Aaradhyacp",
    repo: "streamdown",
    role: "Contributor",
    stars: 5200,
    url: "https://github.com/vercel/streamdown",
  },
  {
    description:
      "Steganalysis web platform used in CTF competitions and security research for analyzing steganography in images.",
    ghostWords: ["PYTHON", "STEGANOGRAPHY", "CTF", "SECURITY"],
    org: "Zeecka",
    prs: [
      "Integrated Sentry for real-time error monitoring",
      "Fixed CI/CD pipelines",
      "Multiple functionality and reliability improvements",
    ],
    prUrl:
      "http://github.com/Zeecka/AperiSolve/issues?q=is%3Apr%20author%3Aaradhyacp",
    repo: "AperiSolve",
    role: "Maintainer",
    stars: 800,
    url: "https://github.com/Zeecka/AperiSolve",
  },
  {
    description:
      "Extracts PyInstaller-packaged Python executables. Used in security research and CTF challenges.",
    ghostWords: ["PYTHON", "REVERSING", "BINARIES", "CTF"],
    org: "pyinstxtractor",
    prs: [
      "Added --info flag for metadata inspection",
      "Improved zlib decompression handling for complex binaries",
    ],
    prUrl:
      "https://github.com/pyinstxtractor/pyinstxtractor-ng/issues?q=is%3Apr+author%3Aaradhyacp",
    repo: "pyinstxtractor-ng",
    role: "Contributor",
    stars: 700,
    url: "https://github.com/pyinstxtractor/pyinstxtractor-ng",
  },
];

const fadeUp = {
  initial: { opacity: 0, y: 24 },
  transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] as const },
  viewport: { margin: "-100px", once: true },
  whileInView: { opacity: 1, y: 0 },
};

export default function OpenSource() {
  return (
    <section
      className="relative bg-sheet px-6 py-24 text-onsheet md:px-12 lg:px-20"
      data-zone="sheet"
      id="oss"
    >
      <SectionHeader eyebrow="Open Source" index="03" wordmark="Open Source" />

      <motion.p
        {...fadeUp}
        className="type-statement -mt-8 mb-16 max-w-2xl text-xl md:mb-24 md:text-2xl"
      >
        I contribute to tools I actually use. When I notice rough edges,{" "}
        <span className="highlight">I fix them.</span>
      </motion.p>

      <div className="flex flex-col">
        {contributions.map((contrib, index) => (
          <motion.article
            {...fadeUp}
            className="relative overflow-hidden border-onsheet/15 border-t py-14 last:border-b md:py-20"
            key={`${contrib.repo}-${index}`}
          >
            <GhostMarquee
              className="top-0"
              reverse={index % 2 === 1}
              seed={`oss-${index}`}
              words={contrib.ghostWords}
            />

            <div className="relative grid gap-10 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:gap-16">
              <div>
                <div className="type-label mb-4 flex flex-wrap items-center gap-x-4 gap-y-2 text-onsheet/50">
                  <span>[03-{index + 1}]</span>
                  <span>{contrib.org}</span>
                  <span
                    className={
                      contrib.role === "Maintainer"
                        ? "text-signal"
                        : "text-onsheet/50"
                    }
                  >
                    {contrib.role}
                  </span>
                </div>
                <h3 className="type-display break-words text-[clamp(2.25rem,6vw,5.5rem)]">
                  {contrib.repo}
                </h3>
                <p className="mt-6 max-w-xl text-lg text-onsheet/70 leading-relaxed">
                  {contrib.description}
                </p>
                <div className="mt-8 flex flex-wrap gap-3">
                  <ArrowPill href={contrib.url} label="View repository" />
                  <ArrowPill href={contrib.prUrl} label="View my PRs" />
                </div>
              </div>

              <div>
                <div className="border-onsheet/15 border-b pb-6">
                  <div className="flex items-start gap-3">
                    <CountUp
                      className="type-thin block text-7xl tabular-nums md:text-8xl"
                      suffix="+"
                      value={contrib.stars}
                    />
                    <HandStar className="mt-1 h-9 w-9 -rotate-6 md:h-11 md:w-11" />
                  </div>
                  <span className="type-label mt-2 block text-onsheet/50">
                    GitHub stars
                  </span>
                </div>
                <ul className="mt-6 space-y-3">
                  {contrib.prs.map((pr, i) => (
                    <li
                      className="flex items-start gap-3 text-onsheet/75"
                      key={`${contrib.repo}-pr-${i}`}
                    >
                      <span
                        aria-hidden="true"
                        className="mt-2 h-1.5 w-1.5 shrink-0 rounded-[2px] bg-signal"
                      />
                      <span className="leading-snug">{pr}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  );
}
