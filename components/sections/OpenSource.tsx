"use client";

import { IconBrandGithub } from "@tabler/icons-react";
import { ArrowUpRight, GitMerge, GitPullRequest, Star } from "lucide-react";
import { motion } from "motion/react";
import Image from "next/image";
import { type ReactNode, useCallback, useState } from "react";
import { TextMorph } from "torph/react";
import ContributionCard from "@/components/oss/ContributionCard";
import KpiTile from "@/components/oss/KpiTile";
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

type PrState = "merged" | "open";

interface PullRequest {
  number: number;
  state: PrState;
  title: string;
}

interface Contribution {
  /** What the repository is. */
  description: string;
  forks: string;
  language: string;
  logo: ReactNode;
  mark: ReactNode;
  merged: number;
  /** Months between my first PR and now. */
  months: number;
  org: string;
  prs: PullRequest[];
  repo: string;
  role: string;
  since: string;
  stars: number;
  /** Short summary of my work in the repository. */
  summary: string;
  total: number;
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
    forks: "348",
    language: "TypeScript",
    logo: <VercelWordmark className="h-5 w-auto" />,
    mark: <VercelMark className="h-3.5 w-4" />,
    merged: 17,
    months: 10,
    org: "Vercel",
    prs: [
      {
        number: 756,
        state: "merged",
        title:
          "Keep images, row headers and headerless tables when copying or downloading tables",
      },
      {
        number: 717,
        state: "open",
        title: "Add GitHub-style admonitions (GFM alerts)",
      },
      {
        number: 559,
        state: "merged",
        title: "Configurable download filenames through unified controls",
      },
      {
        number: 524,
        state: "merged",
        title: "Configure the table CSV separator through controls",
      },
      {
        number: 722,
        state: "merged",
        title: "Pass the original Mermaid error to errorComponent",
      },
    ],
    repo: "streamdown",
    role: "Contributor",
    since: "Feb 2026",
    stars: 5799,
    summary:
      "Most of my work is on tables and Mermaid diagrams: copy and download that keep images, row headers and line breaks, configurable CSV separators and filenames, sticky code block actions, and accessibility fixes for the code block and diagram toolbars.",
    total: 20,
    url: "https://github.com/vercel/streamdown",
  },
  {
    description:
      "TypeScript SDK for building chat bots that run on Slack, Teams, Google Chat, WhatsApp and other platforms from one codebase.",
    forks: "369",
    language: "TypeScript",
    logo: <VercelWordmark className="h-5 w-auto" />,
    mark: <VercelMark className="h-3.5 w-4" />,
    merged: 6,
    months: 7,
    org: "Vercel",
    prs: [
      {
        number: 781,
        state: "merged",
        title: "Native link buttons for WhatsApp CTA URL messages",
      },
      {
        number: 736,
        state: "merged",
        title: "Stop duplicating the card title when posting a card with files",
      },
      {
        number: 1080,
        state: "merged",
        title: "Add the Zoom Team Chat community adapter to the docs",
      },
      {
        number: 772,
        state: "merged",
        title: "Document WhatsApp typing indicator support",
      },
      {
        number: 553,
        state: "merged",
        title:
          "Collapse redundant autolink formatting for emails in Google Chat",
      },
    ],
    repo: "chat",
    role: "Contributor",
    since: "May 2026",
    stars: 2510,
    summary:
      "Work on the WhatsApp and Google Chat adapters: native call-to-action buttons, a fix for duplicated card titles and cleaner email links. I also documented typing indicators and listed my Zoom Team Chat adapter in the community docs.",
    total: 6,
    url: "https://github.com/vercel/chat",
  },
  {
    description:
      "Web app that runs a set of steganography and image analysis tools on an upload and shows the results in one place.",
    forks: "107",
    language: "Python",
    logo: <AperisolveLogo size={44} />,
    mark: <AperisolveLogo size={22} />,
    merged: 12,
    months: 12,
    org: "Zeecka",
    prs: [
      {
        number: 187,
        state: "merged",
        title:
          "Add the stegoveritas analyzer with grouped output and GIF frame extraction",
      },
      {
        number: 136,
        state: "merged",
        title: "Make the web UI responsive on small screens",
      },
      {
        number: 154,
        state: "merged",
        title: "Fix the server CI/CD pipeline",
      },
      {
        number: 123,
        state: "merged",
        title: "Fix a crash on upload caused by a database and disk mismatch",
      },
      {
        number: 182,
        state: "merged",
        title: "Fix ARM build errors in the jphs and jpeg-8a tools",
      },
    ],
    repo: "AperiSolve",
    role: "Maintainer",
    since: "Dec 2025",
    stars: 879,
    summary:
      "Started with crash and dependency fixes, then took on larger work as a maintainer: a new stegoveritas analyzer, a mobile-friendly UI, a working CI/CD pipeline, ARM builds and release versions taken from tags.",
    total: 15,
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

const compact = new Intl.NumberFormat("en", {
  maximumFractionDigits: 1,
  notation: "compact",
});

const prLink = (contrib: Contribution, pr: PullRequest) =>
  `${contrib.url}/pull/${pr.number}`;

const allPrsLink = (contrib: Contribution) =>
  `${contrib.url}/pulls?q=is%3Apr+author%3Aaradhyacp`;

const PrRow = ({
  contrib,
  pr,
  tabIndex,
}: {
  contrib: Contribution;
  pr: PullRequest;
  tabIndex: number;
}) => {
  const Icon = pr.state === "merged" ? GitMerge : GitPullRequest;
  return (
    <li>
      <a
        aria-label={`${pr.state === "merged" ? "Merged" : "Open"} pull request #${pr.number} in ${contrib.repo}: ${pr.title}`}
        className="group flex items-start gap-3 rounded-lg px-3 py-2 transition-colors hover:bg-black/15"
        href={prLink(contrib, pr)}
        rel="noopener noreferrer"
        tabIndex={tabIndex}
        target="_blank"
      >
        <Icon
          aria-hidden="true"
          className="mt-0.5 h-5 w-5 shrink-0 text-[#4ade80]"
        />
        <span className="min-w-0 flex-1 text-[16px] text-white leading-snug">
          {pr.title}
        </span>
        <span className="shrink-0 font-mono text-sm text-white/75">
          #{pr.number}
          {pr.state === "open" ? " · open" : ""}
        </span>
      </a>
    </li>
  );
};

function Kpis({ active, contrib }: { active: boolean; contrib: Contribution }) {
  return (
    // Phones: stars span the full width (the longest figure), the other two
    // share the row below. From sm up, three across.
    <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
      <KpiTile
        caption="on GitHub"
        className="col-span-2 sm:col-span-1"
        icon={<Star aria-hidden="true" className="h-3.5 w-3.5" />}
        label="Stars"
        on={active}
        value={compact.format(contrib.stars).toLowerCase()}
      />
      <KpiTile
        caption={`of ${contrib.total} opened`}
        label="PRs merged"
        on={active}
        value={String(contrib.merged)}
      />
      <KpiTile
        caption={`since ${contrib.since}`}
        label="Months active"
        on={active}
        value={String(contrib.months)}
      />
    </div>
  );
}

interface PanelProps {
  active: boolean;
  contrib: Contribution;
  index: number;
  onActivate: (event: { currentTarget: HTMLElement }) => void;
}

/**
 * Closed: a narrow card with a vertical name. Open: a band-blue folder
 * with its bottom-right corner cut away, holding the repository link.
 */
function Panel({ active, contrib, index, onActivate }: PanelProps) {
  const tab = active ? 0 : -1;
  return (
    <article
      aria-label={`${contrib.repo}, ${contrib.org} open source contribution`}
      className={cn(
        "relative min-w-0 overflow-hidden rounded-2xl transition-[flex-grow] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] lg:basis-24",
        active ? "text-white lg:grow" : "text-onsheet max-lg:h-16 lg:grow-0"
      )}
      data-index={index}
      onFocusCapture={onActivate}
      onPointerEnter={onActivate}
    >
      {/* Surface: outlined card when closed, notched blue folder when open */}
      <div
        aria-hidden="true"
        className={cn(
          "absolute inset-0 transition-colors duration-500",
          active
            ? "folder-shape bg-divider"
            : "rounded-2xl border border-onsheet/15 bg-onsheet/[0.03]"
        )}
      />

      {/* Closed state */}
      <button
        aria-expanded={active}
        aria-label={`Show ${contrib.repo}`}
        className={cn(
          "absolute inset-0 flex items-center justify-between p-5 text-left transition-opacity duration-300 lg:flex-col lg:items-start",
          active ? "pointer-events-none opacity-0" : "opacity-100 delay-200"
        )}
        data-index={index}
        onClick={onActivate}
        tabIndex={active ? -1 : 0}
        type="button"
      >
        <span className="flex items-center justify-between gap-3 font-mono text-onsheet/50 text-xs lg:w-full">
          <span className="max-lg:hidden">{number(index)}</span>
          <span className="text-onsheet/70">{contrib.mark}</span>
        </span>
        <span className="font-medium text-xl tracking-tight max-lg:order-first lg:rotate-180 lg:text-2xl lg:[writing-mode:vertical-rl]">
          {contrib.repo}
        </span>
      </button>

      {/* Open state. On desktop every panel keeps the width it has when open
          (the row minus the two closed cards and gaps), so text never rewraps
          while the panel grows and the row height stays constant. */}
      <div
        className={cn(
          "relative flex h-full min-w-0 flex-col p-6 transition-opacity md:p-8 lg:min-w-[calc(100cqw-216px)]",
          active
            ? "opacity-100 delay-200 duration-500"
            : "pointer-events-none opacity-0 duration-150 max-lg:hidden"
        )}
      >
        <div className="flex items-start justify-between gap-6">
          <div className="min-w-0">
            <p className="font-mono text-sm text-white/85">
              {/* Phones get the short version */}
              <span className="max-md:hidden">{number(index)} · </span>
              {contrib.org} · {contrib.role}
              <span className="max-md:hidden">
                {" "}
                · {contrib.language} · {contrib.forks} forks
              </span>
            </p>
            <h3 className="mt-2 font-medium text-4xl tracking-[-0.03em] xl:text-5xl">
              {/* The morph is empty while closed, so keep the name as text */}
              <span aria-hidden="true">
                <TextMorph as="span" duration={500}>
                  {active ? contrib.repo : ""}
                </TextMorph>
              </span>
              <span className="sr-only">{contrib.repo}</span>
            </h3>
            <p className="mt-3 line-clamp-2 max-w-2xl text-[17px] text-white leading-relaxed">
              {contrib.description}
            </p>
          </div>
          <div className="shrink-0 pt-1 text-white">{contrib.logo}</div>
        </div>

        <div className="mt-6 grid flex-1 gap-6 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] xl:gap-10">
          <div className="flex flex-col gap-4">
            <ContributionCard title="My contributions">
              {contrib.summary}
            </ContributionCard>
            <Kpis active={active} contrib={contrib} />
          </div>

          <div className="flex flex-col pb-[calc(var(--notch-h)+8px)]">
            <p className="px-3 font-mono text-sm text-white/80 uppercase tracking-[0.12em]">
              Selected pull requests
            </p>
            <ul
              aria-label={`Selected pull requests in ${contrib.repo}`}
              className="mt-2 space-y-0.5"
            >
              {contrib.prs.map((pr) => (
                <PrRow
                  contrib={contrib}
                  key={pr.number}
                  pr={pr}
                  tabIndex={tab}
                />
              ))}
            </ul>
            <a
              aria-label={`All ${contrib.total} pull requests in ${contrib.repo}`}
              className="mt-4 ml-3 inline-flex w-fit items-center gap-2 rounded-full border border-white/40 px-5 py-2.5 text-[15px] text-white transition-colors hover:border-white hover:bg-white/10"
              href={allPrsLink(contrib)}
              rel="noopener noreferrer"
              tabIndex={tab}
              target="_blank"
            >
              All {contrib.total} pull requests
              <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
            </a>
          </div>
        </div>
      </div>

      {/* Sits in the cut-away corner, on the page background */}
      <a
        aria-label={`${contrib.repo} repository on GitHub`}
        className={cn(
          "group absolute right-0 bottom-0 flex h-[var(--notch-h)] w-[calc(var(--notch-w)-56px)] items-center justify-end gap-3 pr-1 text-onsheet transition-opacity duration-500",
          active ? "opacity-100 delay-300" : "pointer-events-none opacity-0"
        )}
        href={contrib.url}
        rel="noopener noreferrer"
        tabIndex={tab}
        target="_blank"
      >
        <span className="flex items-center gap-1.5 font-medium text-[15px]">
          <IconBrandGithub aria-hidden="true" className="h-[18px] w-[18px]" />
          Repository
        </span>
        <span className="grid h-12 w-12 place-items-center rounded-full border border-onsheet/20 transition-colors group-hover:bg-onsheet group-hover:text-sheet">
          <ArrowUpRight aria-hidden="true" className="h-5 w-5" />
        </span>
      </a>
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
      aria-labelledby="oss-heading"
      className="relative bg-sheet px-6 py-24 text-onsheet md:px-12 lg:px-20"
      id="oss"
    >
      <SectionHeader id="oss-heading" wordmark="Open Source" />

      <motion.p
        {...fadeUp}
        className="-mt-8 mb-12 max-w-2xl text-lg text-onsheet/70 md:mb-16 md:text-xl"
      >
        Projects I use and contribute to.
      </motion.p>

      <motion.div
        {...fadeUp}
        className="flex flex-col gap-3 [container-type:inline-size] lg:min-h-[600px] lg:flex-row"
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
