import type { Metadata } from "next";

const TITLE = "Projects & Repositories";
const DESCRIPTION =
  "All public GitHub repositories by Tejpal Aradhya CP, searchable by name, description, and language.";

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
