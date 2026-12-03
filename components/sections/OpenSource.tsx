"use client";

import { IconBrandGithub } from "@tabler/icons-react";
import { ArrowUpRight, GitPullRequest, Star } from "lucide-react";
import { motion } from "motion/react";
import Image from "next/image";
import { type ReactNode, useCallback, useState } from "react";
import { TextMorph } from "torph/react";
import SectionHeader from "@/components/ui/SectionHeader";
import { cn } from "@/lib/utils";

const VERCEL_PATH =
  "M59.8 52H0L29.9 0zm67.82-38.45q4.9 0 8.81 2.13a15.5 15.5 0 0 1 6.22 6.32q2.3 4.2 2.38 10.26v2.06h-26.35q.27 4.4 2.58 6.92 2.38 2.47 6.36 2.47a8.4 8.4 0 0 0 7.76-4.93l9.16.67q-1.68 4.98-6.29 7.99t-10.63 3q-5.53 0-9.64-2.27a16 16 0 0 1-6.43-6.46 20 20 0 0 1-2.31-9.72q0-5.52 2.3-9.72a16 16 0 0 1 6.44-6.46 20 20 0 0 1 9.64-2.26m62.55 0q4.47 0 8.18 1.66a15.3 15.3 0 0 1 6.15 4.6q2.38 3 2.87 7.05l-9.23.47a8 8 0 0 0-2.8-5 7.7 7.7 0 0 0-5.17-1.86q-4.33 0-6.7 3-2.4 3-2.39 8.52t2.38 8.52q2.37 3 6.71 3 3.15 0 5.39-1.87 2.24-1.92 2.72-5.46l9.3.4a14.7 14.7 0 0 1-2.87 7.33 16 16 0 0 1-6.15 4.86 21 21 0 0 1-8.39 1.66q-5.53 0-9.64-2.26a16 16 0 0 1-6.44-6.46 20 20 0 0 1-2.3-9.72q0-5.52 2.3-9.72a16 16 0 0 1 6.44-6.46 20 20 0 0 1 9.64-2.26m38.66 0q4.9 0 8.8 2.13a15.5 15.5 0 0 1 6.22 6.32q2.31 4.2 2.38 10.26v2.06h-26.35q.28 4.4 2.58 6.92 2.38 2.47 6.36 2.47a8.4 8.4 0 0 0 7.77-4.93l9.15.67q-1.68 5-6.29 7.99t-10.62 3q-5.53 0-9.65-2.27a16 16 0 0 1-6.43-6.46 20 20 0 0 1-2.31-9.72q0-5.52 2.3-9.72a16 16 0 0 1 6.44-6.46 20 20 0 0 1 9.64-2.26M86.9 36.69l17.24-34.33h10.8L89.96 49.63h-6.12L58.85 2.36h10.81zm71.62-15.55a11 11 0 0 1 2.47-4.48q2.28-2.31 6.38-2.31h3.4v7.26h-3.47q-2.91 0-4.79.8a5.8 5.8 0 0 0-2.77 2.5q-.9 1.72-.9 4.37v20.35h-8.89V14.35h8.33zm101.73 28.5h-8.95V2.35h8.95zM127.62 20.26q-3.7 0-6 2.2-2.32 2.2-2.87 6.2h17.05q-.48-4.34-2.72-6.33a7.8 7.8 0 0 0-5.46-2.07m101.2 0q-3.7 0-6 2.2-2.31 2.2-2.87 6.2H237q-.5-4.34-2.73-6.33a7.8 7.8 0 0 0-5.46-2.07";

const VercelWordmark = ({ className }: { className?: string }) => (
  <svg
    aria-hidden="true"
    className={className}
    fill="currentColor"
    viewBox="0 0 261 52"
  >
    <path d={VERCEL_PATH} />
  </svg>
);

const VercelMark = ({ className }: { className?: string }) => (
  <svg
    aria-hidden="true"
    className={className}
    fill="currentColor"
    viewBox="0 0 60 52"
  >
    <path d="M59.8 52H0L29.9 0z" />
  </svg>
);

interface Contribution {
  description: string;
  /** Large logo shown in the open panel. */
  logo: ReactNode;
  /** Small logo shown in the closed panel. */
  mark: ReactNode;
  org: string;
  prs: string[];
  prUrl: string;
  repo: string;
  role: string;
  stars: number;
  url: string;
}

const AperisolveLogo = ({ size }: { size: number }) => (
  <span
    className="grid place-items-center rounded-full bg-white"
    style={{ height: size, width: size }}
  >
    <Image
      alt=""
      height={size * 0.78}
      src="/logos/aperisolve.svg"
      width={size * 0.78}
    />
  </span>
);

const contributions: Contribution[] = [
  {
    description:
      "Markdown renderer for streaming AI responses. A drop-in replacement for react-markdown, used by Vercel's AI Elements.",
    logo: <VercelWordmark className="w-full max-w-[300px]" />,
    mark: <VercelMark className="h-3.5 w-4" />,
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
      "TypeScript SDK for building chat bots that run on Slack, Teams, Google Chat, WhatsApp and other platforms from one codebase.",
    logo: <VercelWordmark className="w-full max-w-[300px]" />,
    mark: <VercelMark className="h-3.5 w-4" />,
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
      "Web app that runs a set of image analysis tools and shows the results in one place.",
    logo: <AperisolveLogo size={220} />,
    mark: <AperisolveLogo size={22} />,
    org: "Zeecka",
    prs: [
      "Integrated Sentry for error monitoring",
      "Fixed CI/CD pipelines and broken analyzers",
      "Reliability fixes across the codebase",
    ],
    prUrl:
      "https://github.com/Zeecka/AperiSolve/issues?q=is%3Apr%20author%3Aaradhyacp",
    repo: "AperiSolve",
    role: "Maintainer",
    stars: 800,
    url: "https://github.com/Zeecka/AperiSolve",
  },
];

const fadeUp = {
  initial: { opacity: 0, y: 24 },
  transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] as const },
  viewport: { margin: "-100px", once: true },
  whileInView: { opacity: 1, y: 0 },
};

const number = (index: number) => String(index + 1).padStart(2, "0");

interface PanelProps {
  active: boolean;
  contrib: Contribution;
  index: number;
  onActivate: (event: { currentTarget: HTMLElement }) => void;
}

/** Closed: a narrow card with a vertical name. Open: the full story in band blue. */
function Panel({ active, contrib, index, onActivate }: PanelProps) {
  return (
    <article
      className={cn(
        "relative overflow-hidden rounded-2xl transition-[flex-grow,background-color,border-color] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] md:basis-24",
        active
          ? "border border-transparent bg-divider text-white md:grow"
          : "border border-onsheet/15 bg-onsheet/[0.03] text-onsheet max-md:h-16 md:grow-0"
      )}
      data-index={index}
      onFocusCapture={onActivate}
      onPointerEnter={onActivate}
    >
      {/* Closed state */}
      <button
        aria-expanded={active}
        aria-label={`Show ${contrib.repo}`}
        className={cn(
          "absolute inset-0 flex items-center justify-between p-5 text-left transition-opacity duration-300 md:flex-col md:items-start",
          active ? "pointer-events-none opacity-0" : "opacity-100 delay-200"
        )}
        data-index={index}
        onClick={onActivate}
        tabIndex={active ? -1 : 0}
        type="button"
      >
        <span className="flex w-full items-center justify-between gap-3 font-mono text-onsheet/50 text-xs">
          {number(index)}
          <span className="text-onsheet/70">{contrib.mark}</span>
        </span>
        <span className="font-medium text-xl tracking-tight max-md:order-first md:rotate-180 md:text-2xl md:[writing-mode:vertical-rl]">
          {contrib.repo}
        </span>
      </button>

      {/* Open state: fixed min width so text never reflows while the panel grows */}
      <div
        aria-hidden={!active}
        className={cn(
          "grid h-full gap-8 p-6 transition-opacity md:min-w-[680px] md:p-9 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.8fr)]",
          active
            ? "opacity-100 delay-200 duration-500"
            : "pointer-events-none opacity-0 duration-150 max-md:hidden"
        )}
      >
        <div className="flex min-h-0 flex-col">
          <div className="flex items-center justify-between font-mono text-white/70 text-xs">
            <span>
              {contrib.org} · {contrib.role}
            </span>
            <span className="lg:hidden">{number(index)}</span>
          </div>

          <h3 className="mt-4 font-medium text-4xl tracking-[-0.03em] md:text-5xl">
            <TextMorph as="span" duration={500}>
              {active ? contrib.repo : ""}
            </TextMorph>
          </h3>

          <p className="mt-4 max-w-md text-[17px] text-white/85 leading-relaxed">
            {contrib.description}
          </p>

          <ul className="mt-6 space-y-2.5 text-sm text-white/80">
            {contrib.prs.map((pr) => (
              <li className="flex items-start gap-2.5" key={pr}>
                <GitPullRequest
                  aria-hidden="true"
                  className="mt-0.5 h-4 w-4 shrink-0 text-white/60"
                />
                <span className="leading-snug">{pr}</span>
              </li>
            ))}
          </ul>

          <div className="mt-auto flex flex-wrap items-center gap-3 pt-8">
            <a
              className="group inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 font-medium text-[#0b0e0c] text-sm transition-transform hover:-translate-y-0.5"
              href={contrib.url}
              rel="noopener noreferrer"
              tabIndex={active ? 0 : -1}
              target="_blank"
            >
              <IconBrandGithub aria-hidden="true" className="h-4 w-4" />
              Repository
              <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
            </a>
            <a
              className="inline-flex items-center gap-2 rounded-full border border-white/35 px-4 py-2 text-sm text-white transition-colors hover:border-white hover:bg-white/10"
              href={contrib.prUrl}
              rel="noopener noreferrer"
              tabIndex={active ? 0 : -1}
              target="_blank"
            >
              My pull requests
              <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
            </a>
            <span className="ml-1 inline-flex items-center gap-1.5 text-sm text-white/80 tabular-nums">
              <Star aria-hidden="true" className="h-4 w-4" />
              <TextMorph as="span" duration={700}>
                {active ? contrib.stars : 0}
              </TextMorph>
              +
            </span>
          </div>
        </div>

        <div className="relative hidden items-center justify-center lg:flex">
          <span className="absolute top-0 right-0 font-mono text-white/70 text-xs">
            {number(index)}
          </span>
          <div
            className={cn(
              "flex w-full items-center justify-center text-white transition-[opacity,transform] duration-700",
              active ? "scale-100 opacity-100" : "scale-90 opacity-0"
            )}
          >
            {contrib.logo}
          </div>
        </div>
      </div>
    </article>
  );
}

export default function OpenSource() {
  const [activeIndex, setActiveIndex] = useState(0);
  const activate = useCallback((event: { currentTarget: HTMLElement }) => {
    const value = Number(event.currentTarget.dataset.index);
    if (!Number.isNaN(value)) {
      setActiveIndex(value);
    }
  }, []);

  return (
    <section
      className="relative bg-sheet px-6 py-24 text-onsheet md:px-12 lg:px-20"
      id="oss"
    >
      <SectionHeader wordmark="Open Source" />

      <motion.p
        {...fadeUp}
        className="-mt-8 mb-12 max-w-2xl text-lg text-onsheet/70 md:mb-16 md:text-xl"
      >
        Projects I use and contribute to.
      </motion.p>

      <motion.div
        {...fadeUp}
        className="flex flex-col gap-3 md:h-[560px] md:flex-row"
      >
        {contributions.map((contrib, index) => (
          <Panel
            active={index === activeIndex}
            contrib={contrib}
            index={index}
            key={contrib.repo}
            onActivate={activate}
          />
        ))}
      </motion.div>
    </section>
  );
}
