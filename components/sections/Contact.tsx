"use client";

import { motion } from "motion/react";
import Image from "next/image";
import ArrowPill from "@/components/ui/ArrowPill";

const fadeUp = {
  initial: { opacity: 0, y: 24 },
  transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] as const },
  viewport: { margin: "-100px", once: true },
  whileInView: { opacity: 1, y: 0 },
};

export default function Contact() {
  return (
    <section
      className="relative flex min-h-screen flex-col bg-beat px-6 py-16 text-onbeat md:px-12 lg:px-20"
      data-zone="beat"
      id="contact"
    >
      <div className="mb-10 flex items-center gap-4">
        <span className="type-label text-signal-beat">[06] / Contact</span>
        <div className="hairline flex-1" />
      </div>

      <div className="grid flex-1 gap-12 lg:grid-cols-[minmax(0,8fr)_minmax(0,4fr)]">
        <div className="flex flex-col justify-between">
          <motion.h2
            {...fadeUp}
            className="type-display text-[clamp(4rem,15vw,15rem)]"
          >
            Get in touch.
          </motion.h2>

          <motion.div {...fadeUp} className="mt-12">
            <div className="hairline mb-8" />
            <p className="type-statement max-w-xl text-onbeat/60 text-xl md:text-2xl">
              Open to full-time roles, internships, and open-source
              collaboration.{" "}
              <span className="text-onbeat">
                Email is the fastest way to reach me.
              </span>
            </p>

            <div className="mt-10 flex flex-wrap gap-3">
              <ArrowPill href="mailto:boss@aradhyacp.in" label="Email" onDark />
              <ArrowPill
                href="https://github.com/aradhyacp"
                label="GitHub"
                onDark
              />
              <ArrowPill
                href="https://linkedin.com/in/tejpal-aradhya-c-p"
                label="LinkedIn"
                onDark
              />
              <ArrowPill
                download
                href="https://github.com/aradhyacp/resume-archives/raw/refs/heads/main/Tejpal_Aradhya_CP.pdf"
                label="Resume"
                onDark
              />
            </div>
          </motion.div>
        </div>

        {/* Photo card */}
        <motion.div
          {...fadeUp}
          className="flex flex-col items-start gap-4 lg:items-end"
        >
          <div className="border border-onbeat/20 p-2">
            <Image
              alt="Tejpal Aradhya CP"
              className="h-56 w-56 object-cover md:h-64 md:w-64"
              height={256}
              src="https://avatars.githubusercontent.com/u/135510032?v=4"
              width={256}
            />
          </div>
        </motion.div>
      </div>

      {/* Footer */}
      <div className="mt-16 flex flex-wrap items-baseline justify-between gap-4 border-onbeat/15 border-t pt-6">
        <span className="type-label text-onbeat/40">
          © {new Date().getFullYear()} Tejpal Aradhya CP
        </span>
        <a
          className="type-label text-onbeat/40 transition-colors hover:text-onbeat"
          href="https://github.com/aradhyacp/aradhyacp.in"
          rel="noopener noreferrer"
          target="_blank"
        >
          Source on GitHub
        </a>
      </div>
    </section>
  );
}
