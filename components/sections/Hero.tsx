"use client";

import { motion, useReducedMotion } from "motion/react";
import Image from "next/image";
import { useEffect, useState } from "react";
import ArrowPill from "@/components/ui/ArrowPill";
import { Marquee } from "@/components/ui/Marquee";

const ROLES = [
  "AI SYSTEMS",
  "BACKEND & PIPELINES",
  "FULL-STACK PRODUCT",
  "INFRA & OBSERVABILITY",
  "OPEN SOURCE",
];

const NAME_LINES = [
  { size: "text-[clamp(3.25rem,12.5vw,12.5rem)]", text: "TEJPAL" },
  { size: "text-[clamp(2rem,8vw,8rem)]", text: "ARADHYA CP" },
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

export default function Hero() {
  const time = useIstClock();
  const reducedMotion = useReducedMotion();
  const age = new Date().getFullYear() - 2005;

  return (
    <section
      className="column-guides relative flex min-h-screen flex-col overflow-hidden bg-sheet text-onsheet"
      data-zone="sheet"
      id="hero"
    >
      {/* Top meta bar (right-padded to clear the theme toggle) */}
      <header className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 px-6 pt-6 pr-20 md:px-12 md:pr-20 lg:px-20 lg:pr-24">
        <span className="type-label">Tejpal Aradhya CP</span>
        <span className="type-label flex gap-6 text-onsheet/60">
          <span className="hidden sm:inline">Bengaluru, IN</span>
          <span className="tabular-nums">{time} IST</span>
        </span>
      </header>

      {/* Wordmark + photo */}
      <div className="relative flex flex-1 flex-col justify-center py-14">
        <div className="relative grid items-center gap-10 px-6 md:px-10 lg:grid-cols-[minmax(0,1fr)_auto] lg:gap-16 lg:px-16">
          <div>
            <h1>
              {NAME_LINES.map((line, lineIndex) => (
                <motion.span
                  animate={{ opacity: 1, y: 0 }}
                  className={`type-display block ${line.size} ${
                    lineIndex === 1 ? "text-right lg:text-right" : ""
                  }`}
                  initial={
                    reducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }
                  }
                  key={line.text}
                  transition={{
                    delay: lineIndex * 0.15,
                    duration: 0.8,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                >
                  {line.text}
                </motion.span>
              ))}
            </h1>

            <motion.p
              animate={{ opacity: 1, y: 0 }}
              className="type-statement mt-10 max-w-xl text-xl md:text-2xl"
              initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: 20 }}
              transition={{
                delay: 0.45,
                duration: 0.7,
                ease: [0.22, 1, 0.36, 1],
              }}
            >
              Software engineer in Bengaluru. I build AI products end to end:
              the agents, the backends and pipelines behind them, and the
              infrastructure they run on.
            </motion.p>
          </div>

          {/* Photo card */}
          <motion.div
            animate={{ opacity: 1, rotate: 2, y: 0 }}
            className="justify-self-center lg:justify-self-end"
            initial={
              reducedMotion
                ? { opacity: 1, rotate: 2 }
                : { opacity: 0, rotate: 4, y: 24 }
            }
            transition={{ delay: 0.3, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="border border-onsheet/20 bg-sheet p-2 shadow-[6px_6px_0_0] shadow-onsheet/10">
              <Image
                alt="Tejpal Aradhya CP"
                className="h-48 w-48 object-cover md:h-60 md:w-60"
                height={240}
                priority
                src="/pfp.webp"
                width={240}
              />
              <p className="type-label mt-2 flex items-center justify-between text-onsheet/60">
                <span>[{age} y/o]</span>
                <span>@aradhyacp</span>
              </p>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Role marquee band */}
      <div className="border-onsheet/15 border-y">
        <Marquee
          className="py-3"
          itemClassName="type-label !text-xs text-onsheet/70"
          words={ROLES}
        />
      </div>

      {/* Bottom cluster: status + pill links */}
      <motion.div
        animate={{ opacity: 1 }}
        className="flex flex-col flex-wrap justify-between gap-x-8 gap-y-5 px-6 py-6 md:px-12 lg:px-20"
        initial={reducedMotion ? { opacity: 1 } : { opacity: 0 }}
        transition={{ delay: 0.7, duration: 0.7 }}
      >
        <span className="type-label flex items-center gap-2 text-onsheet/60">
          <span
            aria-hidden="true"
            className="h-1.5 w-1.5 animate-pulse rounded-full bg-mark"
          />
          Open to full-time roles and internships
        </span>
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
