export const LINKS = {
  email: "boss@aradhyacp.in",
  github: "https://github.com/aradhyacp",
  linkedin: "https://linkedin.com/in/tejpal-aradhya-c-p",
  resume:
    "https://github.com/aradhyacp/resume-archives/raw/refs/heads/main/Tejpal_Aradhya_CP.pdf",
} as const;

export interface SiteSection {
  id: string;
  keywords?: string[];
  label: string;
}

/** Every section on the home page, in page order. */
export const SECTIONS: SiteSection[] = [
  { id: "hero", keywords: ["home", "top", "intro"], label: "Intro" },
  { id: "about", keywords: ["bio", "background"], label: "About" },
  {
    id: "experience",
    keywords: ["work", "internship", "raison", "job"],
    label: "Experience",
  },
  {
    id: "stack",
    keywords: ["github", "skills", "tools", "tech", "contributions"],
    label: "GitHub & Stack",
  },
  {
    id: "oss",
    keywords: ["open source", "contributions", "pull requests", "vercel"],
    label: "Open Source",
  },
  { id: "projects", keywords: ["work", "portfolio"], label: "Projects" },
  { id: "contact", keywords: ["email", "reach", "hire"], label: "Contact" },
];

/** The few sections linked from the header. */
export const HEADER_SECTION_IDS = [
  "about",
  "experience",
  "projects",
  "contact",
] as const;

/**
 * Scrolls to a home-page section, or navigates home first when called
 * from another page.
 */
export function goToSection(id: string): void {
  if (window.location.pathname !== "/") {
    window.location.assign(`/#${id}`);
    return;
  }
  const reduceMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;
  document
    .getElementById(id)
    ?.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth" });
  window.history.replaceState(null, "", `#${id}`);
}

export function openExternal(url: string): void {
  window.open(url, "_blank", "noopener,noreferrer");
}
