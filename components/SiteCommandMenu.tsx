"use client";

import {
  IconBrandGithub,
  IconBrandLinkedin,
  IconBriefcase,
  IconCode,
  IconCopy,
  IconFileText,
  IconFolder,
  IconFolders,
  IconGitPullRequest,
  IconHash,
  IconHome,
  IconMail,
  IconMoon,
  IconSend,
  IconUser,
} from "@tabler/icons-react";
import type { ReactNode } from "react";
import { projects } from "@/components/sections/Projects";
import {
  CommandMenu,
  type CommandMenuAction,
} from "@/components/ui/command-menu";
import { goToSection, LINKS, openExternal, SECTIONS } from "@/lib/site";
import { toggleThemeMode } from "@/lib/use-theme-mode";

const SECTION_ICONS: Record<string, ReactNode> = {
  about: <IconUser />,
  contact: <IconSend />,
  experience: <IconBriefcase />,
  hero: <IconHome />,
  oss: <IconGitPullRequest />,
  projects: <IconFolder />,
  stack: <IconCode />,
};

const copyEmail = async () => {
  try {
    await navigator.clipboard.writeText(LINKS.email);
  } catch {
    // Clipboard blocked (e.g. insecure context): fall back to the mail client.
    window.location.href = `mailto:${LINKS.email}`;
  }
};

const actions: CommandMenuAction[] = [
  ...SECTIONS.map(
    (section): CommandMenuAction => ({
      action: () => goToSection(section.id),
      group: "Sections",
      icon: SECTION_ICONS[section.id] ?? <IconHash />,
      id: `section-${section.id}`,
      keywords: section.keywords,
      label: section.label,
    })
  ),
  {
    children: [
      ...projects.map(
        (project): CommandMenuAction => ({
          action: () => openExternal(project.live ?? project.github),
          hint: project.tagline,
          icon: <IconFolder />,
          id: `project-${project.name}`,
          keywords: project.tech,
          label: project.name,
        })
      ),
      {
        action: () => window.location.assign("/projects"),
        icon: <IconFolders />,
        id: "project-all",
        keywords: ["repositories", "repos", "index"],
        label: "All repositories",
      },
    ],
    crumb: "Projects",
    group: "Projects",
    icon: <IconFolders />,
    id: "projects",
    keywords: ["work", "repositories"],
    label: "Browse projects",
  },
  {
    action: () => window.location.assign(`mailto:${LINKS.email}`),
    group: "Contact",
    hint: LINKS.email,
    icon: <IconMail />,
    id: "email",
    keywords: ["mail", "gmail", "contact", "hire"],
    label: "Send an email",
  },
  {
    action: copyEmail,
    group: "Contact",
    icon: <IconCopy />,
    id: "copy-email",
    keywords: ["mail", "clipboard"],
    label: "Copy email address",
  },
  {
    action: () => openExternal(LINKS.resume),
    badge: "PDF",
    group: "Contact",
    icon: <IconFileText />,
    id: "resume",
    keywords: ["cv", "pdf", "download"],
    label: "Resume",
  },
  {
    action: () => openExternal(LINKS.github),
    group: "Contact",
    hint: "@aradhyacp",
    icon: <IconBrandGithub />,
    id: "github",
    keywords: ["code", "repositories", "profile"],
    label: "GitHub",
  },
  {
    action: () => openExternal(LINKS.linkedin),
    group: "Contact",
    icon: <IconBrandLinkedin />,
    id: "linkedin",
    keywords: ["profile", "connect"],
    label: "LinkedIn",
  },
  {
    action: toggleThemeMode,
    group: "Preferences",
    icon: <IconMoon />,
    id: "theme",
    keywords: ["dark", "light", "mode", "appearance"],
    label: "Toggle theme",
  },
];

/** Site-wide ⌘K menu: jump to sections, open links, switch theme. */
export default function SiteCommandMenu() {
  return (
    <CommandMenu
      actions={actions}
      placeholder="Search sections, projects, links…"
    />
  );
}
