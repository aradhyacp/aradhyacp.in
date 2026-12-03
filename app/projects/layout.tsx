import type { Metadata } from "next";

const TITLE = "Projects & Repositories";
const DESCRIPTION =
  "Browse every public GitHub repository from Tejpal Aradhya CP — full stack apps, developer tools, AI experiments, and open source contributions, searchable by name, language, and stars.";

export const metadata: Metadata = {
  alternates: {
    canonical: "/projects",
  },
  description: DESCRIPTION,
  openGraph: {
    description: DESCRIPTION,
    title: `${TITLE} | Aradhya CP`,
    type: "website",
    url: "/projects",
  },
  title: TITLE,
  twitter: {
    card: "summary_large_image",
    description: DESCRIPTION,
    title: `${TITLE} | Aradhya CP`,
  },
};

export default function ProjectsLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return children;
}
