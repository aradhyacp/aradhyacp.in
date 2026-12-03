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
      "Markdown renderer for streaming AI responses. A drop-in replacement for react-markdown, used by Vercel's AI Elements.",
    ghostWords: ["REACT", "TYPESCRIPT", "MARKDOWN", "STREAMING"],
    org: "Vercel",
    prs: [
      "Kept images and row headers when copying or downloading tables",
      "Restored table copy and download actions in fullscreen mode",
      "Improved accessibility of code block control buttons",
    ],
    prUrl:
      "https://github.com/vercel/streamdown/issues?q=is%3Apr%20author%3Aaradhyacp",
    repo: "streamdown",
    role: "Contributor",
    stars: 5000,
    url: "https://github.com/vercel/streamdown",
  },
  {
    description:
      "TypeScript SDK for building chat bots that run on Slack, Teams, Google Chat, WhatsApp, and other platforms from one codebase.",
    ghostWords: ["TYPESCRIPT", "CHAT", "WHATSAPP", "BOTS"],
    org: "Vercel",
    prs: [
      "Added native CTA link buttons for WhatsApp messages",
      "Fixed duplicated card titles when posting cards with files",
      "Documented WhatsApp typing indicators and added a Zoom community adapter",
    ],
    prUrl:
      "https://github.com/vercel/chat/issues?q=is%3Apr%20author%3Aaradhyacp",
    repo: "chat",
    role: "Contributor",
    stars: 2000,
    url: "https://github.com/vercel/chat",
  },
  {
    description:
      "Web platform for finding hidden data in images. Widely used in CTFs and security research.",
    ghostWords: ["PYTHON", "STEGANOGRAPHY", "CTF", "SECURITY"],
    org: "Zeecka",
    prs: [
      "Integrated Sentry for error monitoring",
      "Fixed CI/CD pipelines and broken analyzers",
      "Reliability fixes across the codebase",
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
      "Extracts the contents of PyInstaller-built Python executables. Used in reverse engineering and CTFs.",
    ghostWords: ["PYTHON", "REVERSING", "BINARIES", "CTF"],
    org: "pyinstxtractor",
    prs: [
      "Added an --info flag to inspect archive metadata",
      "Improved zlib decompression for unusual binaries",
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
      <SectionHeader eyebrow="Open Source" index="04" wordmark="Open Source" />

      <motion.p
        {...fadeUp}
        className="type-statement -mt-8 mb-16 max-w-2xl text-xl md:mb-24 md:text-2xl"
      >
        Projects I use and contribute to.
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
                  <span>[04-{index + 1}]</span>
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
