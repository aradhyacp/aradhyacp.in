"use client";

import { ArrowUpRight, Mail } from "lucide-react";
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
      aria-labelledby="contact-heading"
      className="relative isolate flex min-h-[86vh] flex-col overflow-hidden bg-[#111214] text-[#f1f2ec]"
      id="contact"
    >
      <div aria-hidden="true" className="absolute inset-0 -z-10">
        <TileShader />
      </div>

      {/* Soft scrim so the text reads over the brightest glare */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_75%_55%_at_50%_50%,rgba(0,0,0,0.5),transparent)]"
      />

      <div className="mx-auto grid w-full max-w-7xl flex-1 items-center gap-10 px-6 py-24 md:grid-cols-2 md:gap-16 md:px-12 lg:px-20">
        <motion.h2
          {...reveal(0)}
          className="font-normal font-sans text-[clamp(3.25rem,9vw,8rem)] leading-[0.95] tracking-[-0.045em]"
          id="contact-heading"
        >
          Get in touch
        </motion.h2>

        <div className="flex flex-col items-start">
          <motion.p
            {...reveal(0.1)}
            className="max-w-xl text-pretty text-white/85 text-xl leading-snug md:text-2xl"
          >
            Open to full-time roles, internships and open-source collaboration.
            Email is the fastest way to reach me.
          </motion.p>

          <motion.a
            {...reveal(0.2)}
            className="group mt-10 inline-flex items-center gap-3 rounded-full bg-white px-6 py-3.5 font-medium text-[#0b0e0c] text-lg shadow-[0_8px_30px_rgba(0,0,0,0.35)] transition-transform hover:-translate-y-0.5 md:text-xl"
            href={`mailto:${LINKS.email}`}
          >
            <Mail aria-hidden="true" className="h-5 w-5" />
            {LINKS.email}
            <ArrowUpRight
              aria-hidden="true"
              className="h-5 w-5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            />
          </motion.a>

          <motion.ul {...reveal(0.3)} className="mt-5 flex flex-wrap gap-3">
            {LINK_ROW.map((link) => (
              <li key={link.label}>
                <a
                  className="group inline-flex items-center gap-1.5 rounded-full border border-white/25 bg-white/10 px-4 py-2 text-base text-white backdrop-blur-md transition-colors hover:border-white/50 hover:bg-white/15"
                  href={link.href}
                  rel="noopener noreferrer"
                  target="_blank"
                >
                  {link.label}
                  <ArrowUpRight
                    aria-hidden="true"
                    className="h-4 w-4 opacity-70 transition-opacity group-hover:opacity-100"
                  />
                </a>
              </li>
            ))}
          </motion.ul>

          <motion.p {...reveal(0.4)} className="type-label mt-8 text-white/65">
            Bengaluru, IN · IST
          </motion.p>
        </div>
      </div>
    </section>
  );
}
