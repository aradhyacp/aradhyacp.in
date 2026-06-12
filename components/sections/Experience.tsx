"use client";

import { motion } from "motion/react";
import SectionHeader from "@/components/ui/SectionHeader";

const fadeUp = {
  initial: { opacity: 0, y: 24 },
  transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] as const },
  viewport: { margin: "-100px", once: true },
  whileInView: { opacity: 1, y: 0 },
};

export default function Experience() {
  const RaisonLogo = () => (
    <svg
      aria-label="Raison"
      className="inline-block h-auto w-full shrink-0 align-middle text-[#000526] dark:text-[#4b97d1]"
      data-slot="logo"
      fill="currentColor"
      role="img"
      viewBox="0 0 1000 178.36"
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <clipPath id="logo-clip">
          <circle
            className="animate-[logo-pulse-sweep_0.6s_ease-out_forwards]"
            cx="144.5"
            cy="170"
            r="240"
            style={{ transformOrigin: "144.5px 170px" }}
          />
        </clipPath>
      </defs>

      <g>
        <path d="M638.42,78.37c0-8.31.52-15.36.73-18.93.1-1.26-.95-2.21-2.21-2-6.41,1.16-11.36,1.68-20.3.11-1.16-.32-2.42.63-2.31,1.89.31,4.21.84,13.25.84,19.67v69.32c0,8.1-.74,18.72-1.05,23.67-.11,1.37,1.16,2.21,2.52,1.89,6.94-1.89,14.72-1.37,20.09.11,1.16.31,2.42-.63,2.31-1.9-.21-5.15-.63-16.09-.63-23.98v-69.84Z" />

        <path d="M591.67,148.2v-41.18c-.01-19.36,1.52-36.56-17.12-46.28-20.08-10.62-43.04-5.85-63.21,8.91-.54.45-.9.9-.9,1.53-.27,2.07-.54,4.41-.63,7.2,0,2.88.27,5.49.63,7.56.45,1.17,1.53,1.98,2.79,1.89,1.08,0,2.07-.81,2.43-1.89.81-2.52,2.79-6.85,7.02-10.81,1.62-1.53,3.6-2.88,6.21-4.14,9.54-4.59,23.77-4.41,32.05,2.25,7.92,5.85,10.89,17.56,9.63,23.77-1.71,9.72-15.93,10.26-22.51,11.97l-6.12,1.44c-8.82,2.25-31.51,6.84-38.09,20.35-4.32,8.82-3.87,22.06,0,29.98,4.95,9.99,12.34,14.95,21.7,16.57,15.17,2.98,26.6-.45,42.35-13.48-.22,3.09-.47,5.82-.63,8.24-.11,1.37,1.16,2.21,2.52,1.89,6.95-1.89,14.73-1.37,20.1.11,1.15.31,2.42-.63,2.31-1.89-.2-5.15-.54-16.11-.54-24ZM560.23,158.7c-6.66,5.22-14.22,6.84-21.25,5.22-5.67-1.53-11.07-5.22-13.77-11.25-1.89-4.23-1.89-14.76,1.08-20.08,6.48-12.16,33.04-16.75,37.64-17.74h6.21v9.81c0,11.07,1.71,25.03-9.9,34.03Z" />

        <path d="M639.15,7.41c.1-1.26-.95-2.21-2.21-2-6.41,1.16-11.36,1.68-20.3.11-1.16-.32-2.42.63-2.31,1.89.31,4.21.1,11.7-.21,16.65-.11,1.37,1.16,2.21,2.52,1.89,6.94-1.89,14.72-1.37,20.09.11,1.16.31,2.42-.63,2.31-1.9-.21-5.15-.1-13.17.11-16.75Z" />

        <path d="M734.83,160.21c-10.31,14.72-25.67,17.88-39.13,18.09-11.88,0-21.35-2.21-34.82-9.68-.84-.42-1.26-1.58-.84-2.53,3.57-9.36,4-12.31,4.95-17.46.1,0,.42-.63,1.16-.74.84,0,1.26.53,1.37.53.95,2.73,4.52,10.83,13.36,16.2,4,2.42,8.52,3.58,14.52,4.1,5.89.53,17.88-1.16,23.56-8.52,3.36-4.21,5.15-11.26,3.15-17.15-2.63-9.04-13.67-12.31-23.25-15.99l-4.42-1.68c-16.41-6.42-28.71-10.1-31.87-27.45-2-9.99.95-25.03,12.2-34.29,13.57-11.04,38.5-10.31,52.49-4.42,3.26,1.26,7.58,3.79,7.68,4,.21.21.31.42.31.63v.11c-3.05,9.99-3.05,10.1-4.52,19.04-.11.63-.53,1.05-1.16,1.26-.63.21-1.37,0-1.79-.53-.42-2.21-2.21-9.47-8.62-14.62-2.73-2.1-6.1-3.47-10.73-4.21-6.2-1.26-17.88-.53-24.82,7.05-3.37,3.89-4.84,10.52-3.16,16.2,3.16,10.31,15.67,14.2,24.72,17.36l4.21,1.47c10.52,3.68,25.04,6.21,30.19,20.62,3.16,9.05,2.42,22.09-4.73,32.61Z" />

        <path d="M862.86,74.17c-16.94-18.41-43.66-20.83-59.54-18.09-7.89,1.47-15.25,3.89-21.88,7.58-22.3,12.73-26.93,30.08-28.19,48.49-.95,18.41,1.79,39.76,20.62,53.64,21.04,15.78,47.01,14.51,65.42,8.1,21.36-7.58,31.66-21.04,36.5-41.13,4.21-17.46,2.73-41.65-12.94-58.59ZM852.03,133.49c-2.42,12.52-9.04,26.72-23.98,32.82-8.63,3.47-22.3,3.68-31.34-2.42-16.2-10.83-19.15-33.13-19.15-46.81,0-12.52,2.21-35.76,19.36-47.12,2.94-1.89,6.41-3.37,10.83-4.42,7.26-1.37,22.72-.63,32.29,8.83,14.52,14.52,14.2,46.6,11.99,59.11Z" />

        <path d="M998.94,152.32v-47.02c0-10.1,2.21-28.71-9.99-39.97-9.89-9.26-29.45-11.04-38.71-9.99-13.78,1.16-25.98,7.36-35.87,21.56,0,0,.21-9.04.84-17.46.11-1.26-1.05-2.21-2.31-2.1-8.63,1.26-13.57,1.26-21.88,0-1.26-.11-2.32.63-2.21,1.89.21,5.36.84,19.46.84,29.14v64.48c0,6.31-.53,15.67-.84,19.88-.11,1.16,1.05,2,2.21,1.89,9.15-1.26,10.94-1.89,22.08-.11,1.26.21,2.42-.74,2.21-2-.32-3.37-.95-10.41-.95-20.41v-24.72c0-5.47-1.16-41.23,15.25-53.01,9.25-6.63,23.98-6.1,31.56-1.89,14.72,8.1,14.3,35.03,14.3,41.86v37.76c0,8.73-.63,16.62-1.05,20.41-.1,1.26,1.05,2.1,2.21,1.89,6.84-1.16,12.73-1.47,21.04,0,1.26.21,2.42-.63,2.32-1.89-.31-4.31-1.05-13.57-1.05-20.19Z" />

        <path d="M432.96,91.73c-.84-1.05-.31-2.73,1.05-3.05,13.88-3.16,28.4-6.31,38.5-21.88,5.89-9.25,6.63-30.61,1.48-40.18-11.99-22.3-44.08-20.3-57.33-20.3h-27.24l-16.94-.95c-1.16,0-2.1.84-2,2,.21,5.68.84,22.19,1.06,33.03.31,29.35-.21,98.24-.21,98.24,0,18.93-.42,29.45-.63,33.66,0,1.26,1.06,2,2.21,1.89,7.05-1.26,15.78-.1,22.09.32,1.16.11,2-.74,1.89-1.89-.42-4.94-1.26-17.99-1.26-33.76v-45.02c0-1.05.95-2,2-2h2.52c.53,0,1.16.21,1.47.63l.42.63,58.58,80.68c.42.53,1.16.84,1.79.74,12.31-1.26,19.56-.84,30.5-.11.11,0,.47-.05.75-.33.32-.33.4-.87.19-1.35-20.3-27-40.6-53.99-60.9-80.99ZM397.83,83.53c-1.05,0-2-.84-2-1.89V26.63l.21-9.36c11.78-1.47,38.5-3.57,50.06,10.31,7.58,8.84,8.52,21.88,5.16,32.19-4.21,12.41-13.26,19.04-25.56,21.98-7.05,1.9-10.73,2.21-27.87,1.79Z" />
      </g>

      <g>
        <path d="M145.25,169.73c-.43-.38-1.07-.38-1.5,0-3.94,3.5-8.35,4.81-11.54,4.81H2.95c-1.63,0-2.95-1.32-2.95-2.95v-10.57c0-1.63,1.32-2.95,2.95-2.95h283.13c1.63,0,2.95,1.32,2.95,2.95v10.57c0,1.63-1.32,2.95-2.95,2.95h-129.3c-3.16,0-7.6-1.31-11.54-4.81Z" />

        <g>
          <path d="M99.95,127.98h0c.99-3.14,2.42-6.12,4.25-8.86h0c3.12-4.66,6.87-8.87,11.15-12.49h0c2.52-2.13,5.32-3.9,8.33-5.24h0c5.15-2.3,10.6-3.85,16.19-4.59l2.65-.35c1.66-.22,2.83-1.74,2.61-3.41L133.19,2.64c-.22-1.66-1.74-2.83-3.41-2.61l-8.63,1.14c-1.66.22-2.83,1.74-2.61,3.41l9.78,74.11c.29,2.17-2.72,3.02-3.61,1.02L94.11,11.38c-.69-1.53-2.48-2.21-4.01-1.53l-9.27,4.15c-1.53.69-2.21,2.48-1.53,4.01l29.19,65.18c.68,1.52-1.34,2.8-2.42,1.52L59.87,30.14c-1.08-1.28-3-1.44-4.28-.36l-8.86,7.5c-1.28,1.08-1.44,3-.36,4.28l43.02,50.81c1.02,1.21-.48,2.89-1.8,2.01l-55.44-37.06c-1.39-.93-3.28-.56-4.21.84l-7.26,10.86c-.93,1.39-.56,3.28.84,4.21l49.75,33.26c1.63,1.09.42,3.62-1.45,3.03l-57.2-17.98c-1.6-.5-3.3.39-3.81,1.99l-4.35,13.85c-.5,1.6.39,3.3,1.99,3.81l44.43,13.97c.73.23.56,1.31-.2,1.31H3.03c-1.68,0-3.03,1.36-3.03,3.03v15.97c0,1.68,1.36,3.03,3.03,3.03h91.19c1.68,0,3.03-1.36,3.03-3.03h0c0-5.93.9-11.82,2.68-17.48Z" />

          <rect
            height="13.33"
            rx="3.03"
            ry="3.03"
            transform="translate(85.56 199.35) rotate(-80.64)"
            width="97.26"
            x="111.61"
            y="42.6"
          />

          <rect
            height="11.88"
            rx="3.03"
            ry="3.03"
            transform="translate(53.15 200.07) rotate(-64.09)"
            width="97.26"
            x="137.76"
            y="51.64"
          />

          <rect
            height="10.42"
            rx="3.03"
            ry="3.03"
            transform="translate(15.11 179.11) rotate(-48.01)"
            width="97.26"
            x="160.04"
            y="67.37"
          />

          <rect
            height="8.97"
            rx="3.03"
            ry="3.03"
            transform="translate(-15.01 133.88) rotate(-32.01)"
            width="97.26"
            x="177.26"
            y="88.61"
          />

          <rect
            height="7.52"
            rx="3.03"
            ry="3.03"
            transform="translate(-23.02 68.21) rotate(-15.64)"
            width="97.26"
            x="188.23"
            y="114.17"
          />

          <path d="M191.78,145.5h0c0,1.65,1.36,2.99,3.03,2.99h91.19c1.68,0,3.03-1.34,3.03-2.99h0c0-1.65-1.36-2.99-3.03-2.99h-91.19c-1.68,0-3.03,1.34-3.03,2.99Z" />
        </g>
      </g>
    </svg>
  );

  return (
    <section
      className="relative bg-sheet px-6 py-24 text-onsheet md:px-12 lg:px-20"
      data-zone="sheet"
      id="experience"
    >
      <SectionHeader eyebrow="Experience" index="02" wordmark="Experience" />

      <div className="grid gap-12 lg:grid-cols-[auto_1fr] lg:gap-16">
        <div className="hidden flex-col items-center justify-between border-onsheet/15 border-r pr-6 lg:flex">
          <span aria-hidden="true" className="type-display text-2xl text-mark">
            *
          </span>
          <span
            className="type-label text-onsheet/60"
            style={{ writingMode: "vertical-rl" }}
          >
            Experience
          </span>
          <span
            className="type-label text-onsheet/40"
            style={{ writingMode: "vertical-rl" }}
          >
            [02-1]
          </span>
        </div>

        <div className="grid gap-16 lg:grid-cols-2 lg:gap-20">
          <motion.div {...fadeUp} className="space-y-6">
            <div className="flex items-center gap-4">
              <span className="type-label text-signal">[+] Raison</span>
              <div className="hairline flex-1" />
            </div>

            <a
              aria-label="Visit Raison website"
              className="inline-block w-full"
              href="https://raison.is"
              rel="noopener noreferrer"
              target="_blank"
            >
              <RaisonLogo />
            </a>
            <h3 className="mb-2 font-semibold text-onsheet text-xl">
              Software Engineer
            </h3>
            <div className="type-label mb-4 text-onsheet/60">
              Research &amp; Development — Intern
            </div>
            <div className="type-label text-onsheet/60">
              May — August 2026 • Remote — Paris, France
            </div>

            <p className="text-lg text-onsheet/75 leading-relaxed">
              Raison is an AI tutoring platform embedded inside learning
              management systems used by schools, universities, and training
              organisations. During this internship I worked as a hands-on
              software engineer on product-facing work that adapted and extended
              core tutoring experiences for public and messaging surfaces.
            </p>
          </motion.div>

          <motion.div {...fadeUp} className="space-y-8">
            <div>
              <div className="mb-4 flex items-center gap-4">
                <span className="type-label text-signal">
                  [+] What I have did
                </span>
                <div className="hairline flex-1" />
              </div>

              <div className="space-y-6">
                <div>
                  <h4 className="font-semibold text-onsheet">
                    1. Public website & interactive product experience
                  </h4>
                  <p className="text-onsheet/75 leading-relaxed">
                    Designed and developed Raison's public website and an
                    interactive demonstration of the tutoring product. This
                    involved separating the tutoring experience from its
                    authentication layer, preloading teaching content for
                    immediate interaction, and building the flow from the public
                    site into the interactive demo. I also implemented a
                    lead-capture flow tied to the commercial pipeline so
                    prospective users could interact with the product and
                    convert.
                  </p>
                </div>

                <div>
                  <h4 className="font-semibold text-onsheet">
                    2. AI tutor on WhatsApp
                  </h4>
                  <p className="text-onsheet/75 leading-relaxed">
                    Built a working WhatsApp integration for the AI tutor using
                    a Chat-SDK, connecting messaging to Raison's tutoring
                    engine. Work included integrating an unfamiliar third-party
                    SDK, handling conversational state across messages, adapting
                    LMS-designed tutoring interactions to a messaging interface,
                    and delivering an end-to-end tutoring conversation inside
                    WhatsApp.
                  </p>
                </div>

                <div>
                  <h4 className="font-semibold text-onsheet">
                    3. Product codebase contributions
                  </h4>
                  <p className="text-onsheet/75 leading-relaxed">
                    Contributed changes across the product codebase alongside
                    the engineering team: understanding existing systems,
                    implementing product-driven changes, and shipping features
                    that supported the public demo and messaging integrations.
                  </p>
                </div>
              </div>
            </div>

            <div>
              <div className="mb-4 flex items-center gap-4">
                <span className="type-label text-signal">
                  [+] Technical scope
                </span>
                <div className="hairline flex-1" />
              </div>

              <ul className="list-inside list-disc text-onsheet/75 leading-relaxed">
                <li>Full-stack web and product development</li>
                <li>AI tutoring systems and authentication boundaries</li>
                <li>Anonymous product experiences and lead-capture flows</li>
                <li>
                  WhatsApp integrations, Chat-SDKs, and conversational state
                </li>
                <li>
                  Working within an existing production codebase and product
                  experimentation
                </li>
              </ul>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
