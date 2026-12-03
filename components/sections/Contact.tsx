"use client";

import { ArrowUpRight } from "lucide-react";
import { motion } from "motion/react";
import TileShader from "@/components/contact/TileShader";
import { LINKS } from "@/lib/site";

const EASE = [0.22, 1, 0.36, 1] as const;

const reveal = (delay: number) => ({
  initial: { filter: "blur(6px)", opacity: 0, y: 16 },
  transition: { delay, duration: 0.9, ease: EASE },
  viewport: { margin: "-80px", once: true },
  whileInView: { filter: "blur(0px)", opacity: 1, y: 0 },
});

const LINK_ROW = [
  { href: LINKS.github, label: "GitHub" },
  { href: LINKS.linkedin, label: "LinkedIn" },
  { href: LINKS.resume, label: "Resume" },
];

/**
 * Minimal contact block over a softly lit tile wall. The wall is dark in
 * both themes, so the type on it is always light.
 */
export default function Contact() {
  return (
    <section
      className="relative isolate flex min-h-[86vh] flex-col overflow-hidden bg-[#111214] text-[#f1f2ec]"
      id="contact"
    >
      <div aria-hidden="true" className="absolute inset-0 -z-10">
        <TileShader />
      </div>

      <motion.p
        {...reveal(0)}
        className="type-label absolute top-10 left-6 text-white/55 md:left-12 lg:left-20"
      >
        [06] / Contact
      </motion.p>

      <div className="grid flex-1 grid-rows-[1fr_auto] md:grid-rows-2">
        {/* Upper half: a single vertical hairline down to the horizon */}
        <div aria-hidden="true" className="relative min-h-40">
          <span className="absolute top-0 bottom-0 left-1/2 hidden w-px bg-white/10 md:block" />
        </div>

        {/* Lower half starts on the horizon line */}
        <div className="grid content-start gap-8 border-white/15 border-t px-6 pt-6 pb-16 md:grid-cols-2 md:gap-12 md:px-12 lg:px-20">
          <motion.h2
            {...reveal(0.1)}
            className="-mt-1 font-normal font-sans text-[clamp(3.25rem,9vw,8.5rem)] leading-[0.9] tracking-[-0.045em] md:pl-[8%]"
          >
            Get in touch
          </motion.h2>

          <div className="max-w-md space-y-6 md:pt-1">
            <motion.p
              {...reveal(0.2)}
              className="text-[17px] text-white/80 leading-snug"
            >
              Open to full-time roles, internships and open-source
              collaboration. Email is the fastest way to reach me.
            </motion.p>

            <motion.a
              {...reveal(0.3)}
              className="group inline-flex items-center gap-2 border-white/30 border-b pb-1 text-lg transition-colors hover:border-white md:text-xl"
              href={`mailto:${LINKS.email}`}
            >
              {LINKS.email}
              <ArrowUpRight
                aria-hidden="true"
                className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </motion.a>

            <motion.ul
              {...reveal(0.4)}
              className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-white/60"
            >
              {LINK_ROW.map((link) => (
                <li key={link.label}>
                  <a
                    className="group inline-flex items-center gap-1 transition-colors hover:text-white"
                    href={link.href}
                    rel="noopener noreferrer"
                    target="_blank"
                  >
                    {link.label}
                    <ArrowUpRight
                      aria-hidden="true"
                      className="h-3.5 w-3.5 opacity-60 transition-opacity group-hover:opacity-100"
                    />
                  </a>
                </li>
              ))}
              <li className="text-white/40">Bengaluru, IN · IST</li>
            </motion.ul>
          </div>
        </div>
      </div>
    </section>
  );
}
