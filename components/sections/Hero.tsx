"use client";

import { motion, useReducedMotion } from "motion/react";
import Image from "next/image";
import { useEffect, useState } from "react";
import { TextMorph } from "torph/react";
import ArrowPill from "@/components/ui/ArrowPill";
import { Marquee } from "@/components/ui/Marquee";

const ROLES = [
  "AI SYSTEMS",
  "BACKEND & PIPELINES",
  "FULL-STACK PRODUCT",
  "INFRA & OBSERVABILITY",
  "OPEN SOURCE",
];

const useIstClock = () => {
  const [time, setTime] = useState("--:--:--");

  useEffect(() => {
    const update = () =>
      setTime(
        new Date().toLocaleTimeString("en-IN", {
          hour12: false,
          timeZone: "Asia/Kolkata",
        })
      );
    update();
    const id = setInterval(update, 1000);
    return () => clearInterval(id);
  }, []);

  return time;
};

const EASE = [0.22, 1, 0.36, 1] as const;

/** Blur-and-rise entrance, skipped for reduced motion. */
const enter = (delay: number, reducedMotion: boolean | null) => ({
  animate: { filter: "blur(0px)", opacity: 1, y: 0 },
  initial: reducedMotion
    ? { filter: "blur(0px)", opacity: 1, y: 0 }
    : { filter: "blur(8px)", opacity: 0, y: 24 },
  transition: { delay, duration: 0.9, ease: EASE },
});

export default function Hero() {
  const time = useIstClock();
  const reducedMotion = useReducedMotion();

  return (
    <section
      className="relative flex min-h-screen flex-col overflow-hidden bg-sheet text-onsheet"
      data-zone="sheet"
      id="hero"
    >
      {/* Top meta bar (top-padded to clear the fixed site header) */}
      <header className="flex justify-end px-6 pt-24 md:px-12 lg:px-20">
        <span className="type-label flex gap-6 text-onsheet/60">
          <span className="hidden sm:inline">Bengaluru, IN</span>
          <span className="flex gap-[0.5ch] tabular-nums">
            <TextMorph as="span" duration={350}>
              {time}
            </TextMorph>
            IST
          </span>
        </span>
      </header>

      {/* Name, with the photo set inline, then one line on what I do */}
      <div className="relative flex flex-1 flex-col justify-center px-6 py-16 md:px-12 lg:px-20">
        <h1 className="font-normal text-[clamp(2.75rem,6.4vw,6rem)] leading-[1.02] tracking-[-0.045em]">
          <motion.span {...enter(0, reducedMotion)} className="block">
            Tejpal
            <span className="mx-[0.18em] inline-block h-[0.78em] w-[1.5em] overflow-hidden rounded-full align-[-0.08em] ring-1 ring-onsheet/15">
              <Image
                alt="Tejpal Aradhya CP"
                className="h-full w-full object-cover object-[50%_30%]"
                height={96}
                priority
                src="/pfp.webp"
                width={180}
              />
            </span>
            Aradhya CP
          </motion.span>
          <motion.span
            {...enter(0.12, reducedMotion)}
            className="block font-serif text-onsheet/55 italic tracking-[-0.02em]"
          >
            builds AI products, end to end.
          </motion.span>
        </h1>

        <motion.p
          {...enter(0.3, reducedMotion)}
          className="mt-8 max-w-xl text-lg text-onsheet/70 leading-relaxed md:text-xl"
        >
          Software engineer in Bengaluru. The agents, the backends and pipelines
          behind them, and the infrastructure they run on.
        </motion.p>
      </div>

      {/* Role marquee band */}
      <div className="border-onsheet/15 border-y">
        <Marquee
          className="py-3"
          itemClassName="type-label !text-xs text-onsheet/70"
          repeat={4}
          speed="90s"
          words={ROLES}
        />
      </div>

      {/* Bottom cluster: pill links, with room before the divider below */}
      <motion.div
        animate={{ opacity: 1 }}
        className="px-6 pt-8 pb-20 md:px-12 md:pb-28 lg:px-20"
        initial={reducedMotion ? { opacity: 1 } : { opacity: 0 }}
        transition={{ delay: 0.7, duration: 0.7 }}
      >
        <div className="flex flex-wrap gap-3">
          <ArrowPill href="https://github.com/aradhyacp" label="GitHub" />
          <ArrowPill
            href="https://linkedin.com/in/tejpal-aradhya-c-p"
            label="LinkedIn"
          />
          <ArrowPill href="mailto:boss@aradhyacp.in" label="Email" />
          <ArrowPill
            href="https://github.com/aradhyacp/resume-archives/raw/refs/heads/main/Tejpal_Aradhya_CP.pdf"
            label="Resume"
          />
        </div>
      </motion.div>
    </section>
  );
}
