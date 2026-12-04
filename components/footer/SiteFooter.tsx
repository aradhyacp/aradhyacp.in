"use client";

import { ArrowUp, ArrowUpRight } from "lucide-react";
import { motion } from "motion/react";
import Image from "next/image";
import { useEffect, useState } from "react";
import { TextMorph } from "torph/react";
import RidgelineScene from "@/components/footer/RidgelineScene";
import { HEADER_SECTION_IDS, LINKS, SECTIONS } from "@/lib/site";
import { scrollToTop } from "@/lib/smooth-scroll";
import { useThemeMode } from "@/lib/use-theme-mode";

/**
 * Dither tones, paper first. Built from the divider blue (#2d66e6 /
 * #4a80f2) so the range matches the woven band. Dark mode uses the same
 * blues, dimmed, with the nearest ridges brightest.
 */
const TONES = {
  dark: [
    "#0b0e0c",
    "#0d1528",
    "#132448",
    "#1b3a7c",
    "#2657c4",
    "#3f6dce",
    "#6f93e2",
  ],
  light: [
    "#f1f2ec",
    "#dde4f0",
    "#b4c8f2",
    "#7fa3f0",
    "#4a80f2",
    "#2d66e6",
    "#1b45ad",
  ],
} as const;

const SOURCE_URL = "https://github.com/aradhyacp/aradhyacp.in";

const indexLinks = HEADER_SECTION_IDS.map((id) =>
  SECTIONS.find((section) => section.id === id)
).filter((section) => section !== undefined);

const elsewhere = [
  { href: LINKS.github, label: "GitHub" },
  { href: LINKS.linkedin, label: "LinkedIn" },
  { href: LINKS.resume, label: "Resume" },
];

const external = { rel: "noopener noreferrer", target: "_blank" } as const;

const EASE = [0.2, 0.7, 0.1, 1] as const;
const rise = (delay: number) => ({
  initial: { filter: "blur(5px)", opacity: 0, y: 12 },
  transition: { delay, duration: 0.9, ease: EASE },
  viewport: { margin: "-40px", once: true },
  whileInView: { filter: "blur(0px)", opacity: 1, y: 0 },
});

const useIstTime = () => {
  const [time, setTime] = useState("--:--");
  useEffect(() => {
    const update = () =>
      setTime(
        new Date().toLocaleTimeString("en-IN", {
          hour: "2-digit",
          hour12: false,
          minute: "2-digit",
          timeZone: "Asia/Kolkata",
        })
      );
    update();
    const id = setInterval(update, 10_000);
    return () => clearInterval(id);
  }, []);
  return time;
};

const linkClass =
  "group inline-flex items-center gap-1 text-onsheet/70 transition-colors hover:text-onsheet";

/** Site footer: who, where to go next, and a range of dithered mountains. */
export default function SiteFooter() {
  const themeMode = useThemeMode();
  const time = useIstTime();

  return (
    <footer className="relative overflow-hidden bg-sheet text-onsheet">
      <div className="relative z-10 px-6 pt-20 md:px-12 md:pt-24 lg:px-20">
        {/* Who + back to top */}
        <motion.div
          {...rise(0)}
          className="flex flex-wrap items-center justify-between gap-6"
        >
          <a className="flex items-center gap-3" href="/#hero">
            <Image
              alt=""
              className="h-10 w-10 rounded-full object-cover"
              height={40}
              src="/pfp.webp"
              width={40}
            />
            <span>
              <span className="block font-medium text-lg leading-tight">
                Tejpal Aradhya CP
              </span>
              <span className="block text-onsheet/55 text-sm">
                Software engineer building AI products end to end
              </span>
            </span>
          </a>
          <button
            className="group flex h-10 items-center gap-2 rounded-full border border-onsheet/15 px-4 text-onsheet/70 text-sm transition-colors hover:border-onsheet/40 hover:text-onsheet"
            onClick={scrollToTop}
            type="button"
          >
            Back to top
            <ArrowUp
              aria-hidden="true"
              className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5"
            />
          </button>
        </motion.div>

        {/* Index + elsewhere: one ruled line, or two columns on phones */}
        <motion.div
          {...rise(0.12)}
          className="mt-10 grid grid-cols-2 gap-6 border-onsheet/15 border-y py-5 text-sm sm:flex sm:flex-row sm:items-center sm:justify-between sm:gap-4 sm:py-4"
        >
          <nav aria-label="Footer">
            <ul className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:gap-x-6 sm:gap-y-2">
              {indexLinks.map((section) => (
                <li key={section.id}>
                  <a className={linkClass} href={`/#${section.id}`}>
                    {section.label}
                  </a>
                </li>
              ))}
              <li>
                <a className={linkClass} href="/projects">
                  All projects
                </a>
              </li>
            </ul>
          </nav>
          <ul className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:gap-x-6 sm:gap-y-2">
            {elsewhere.map((link) => (
              <li key={link.label}>
                <a className={linkClass} href={link.href} {...external}>
                  {link.label}
                  <ArrowUpRight
                    aria-hidden="true"
                    className="h-3.5 w-3.5 opacity-50 transition-opacity group-hover:opacity-100"
                  />
                </a>
              </li>
            ))}
            <li>
              <a className={linkClass} href={`mailto:${LINKS.email}`}>
                Email
              </a>
            </li>
          </ul>
        </motion.div>

        {/* Fine print, sitting in the mist above the range */}
        <motion.div
          {...rise(0.3)}
          className="type-label mt-5 flex flex-wrap items-center justify-between gap-x-6 gap-y-2 text-onsheet/50"
        >
          <span>© {new Date().getFullYear()} Tejpal Aradhya CP</span>
          <span className="flex items-center gap-[0.6ch] tabular-nums">
            12.97° N 77.59° E · Bengaluru ·
            <TextMorph as="span" duration={350}>
              {time}
            </TextMorph>
            IST
          </span>
          <a
            className="inline-flex items-center gap-1 transition-colors hover:text-onsheet"
            href={SOURCE_URL}
            rel="noopener noreferrer"
            target="_blank"
          >
            Source
            <ArrowUpRight aria-hidden="true" className="h-3 w-3" />
          </a>
        </motion.div>
      </div>

      <RidgelineScene
        className="-mt-10 h-[clamp(240px,32vw,420px)]"
        ridges={6}
        seed={23}
        tones={TONES[themeMode]}
      />
    </footer>
  );
}
