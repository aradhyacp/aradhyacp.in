import type { Metadata } from "next";
import {
  Archivo,
  Bricolage_Grotesque,
  Instrument_Sans,
  Instrument_Serif,
  JetBrains_Mono,
} from "next/font/google";
import "./globals.css";
import SiteFooter from "@/components/footer/SiteFooter";
import SiteCommandMenu from "@/components/SiteCommandMenu";
import SiteHeader from "@/components/SiteHeader";
import SmoothScroll from "@/components/SmoothScroll";
import { cn } from "@/lib/utils";

const archivo = Archivo({
  axes: ["wdth"],
  subsets: ["latin"],
  variable: "--font-archivo",
});

const bricolage = Bricolage_Grotesque({
  subsets: ["latin"],
  variable: "--font-bricolage",
});

const instrument = Instrument_Sans({
  subsets: ["latin"],
  variable: "--font-instrument",
});

const instrumentSerif = Instrument_Serif({
  style: ["italic"],
  subsets: ["latin"],
  variable: "--font-instrument-serif",
  weight: "400",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains",
});

const SITE_URL = "https://aradhyacp.in";
const SITE_NAME = "Tejpal Aradhya CP — Portfolio";
const TITLE = "Tejpal Aradhya CP — Software Engineer";
const DESCRIPTION =
  "Tejpal Aradhya CP is a software engineer in Bengaluru, India, building AI products end to end: agents, backends, data pipelines, and the infrastructure they run on.";

export const metadata: Metadata = {
  alternates: {
    canonical: "/",
  },
  authors: [{ name: "Tejpal Aradhya CP", url: SITE_URL }],
  category: "technology",
  creator: "Tejpal Aradhya CP",
  description: DESCRIPTION,
  icons: {
    apple: [{ url: "/pfp.webp" }],
    icon: [
      { sizes: "any", url: "/favicon.ico" },
      { type: "image/png", url: "/favicon.png" },
    ],
  },
  keywords: [
    "Aradhya CP",
    "Tejpal Aradhya",
    "Tejpal Aradhya CP",
    "full-stack developer",
    "software engineer Bengaluru",
    "React developer",
    "Next.js developer",
    "TypeScript developer",
    "open source contributor",
    "AI application developer",
    "AI engineer",
    "AI agents",
    "backend engineer",
    "DevOps",
    "observability",
    "applied AI",
    "developer portfolio",
  ],
  metadataBase: new URL(SITE_URL),
  openGraph: {
    description: DESCRIPTION,
    locale: "en_US",
    siteName: SITE_NAME,
    title: TITLE,
    type: "website",
    url: SITE_URL,
  },
  publisher: "Tejpal Aradhya CP",
  robots: {
    follow: true,
    googleBot: {
      follow: true,
      index: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
    index: true,
  },
  title: {
    default: TITLE,
    template: "%s | Aradhya CP",
  },
  twitter: {
    card: "summary_large_image",
    description: DESCRIPTION,
    title: TITLE,
  },
};

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  address: {
    "@type": "PostalAddress",
    addressCountry: "IN",
    addressLocality: "Bengaluru",
  },
  alternateName: "Aradhya CP",
  description: DESCRIPTION,
  image: `${SITE_URL}/pfp.webp`,
  jobTitle: "Software Engineer",
  knowsAbout: [
    "Full-Stack Development",
    "React",
    "Next.js",
    "TypeScript",
    "Applied AI",
    "LLM Integration",
    "AI Agents",
    "Backend Development",
    "DevOps",
    "Observability",
    "Open Source Software",
  ],
  name: "Tejpal Aradhya CP",
  sameAs: [
    "https://github.com/aradhyacp",
    "https://linkedin.com/in/tejpal-aradhya-c-p",
  ],
  url: SITE_URL,
};

const websiteJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  author: {
    "@type": "Person",
    name: "Tejpal Aradhya CP",
  },
  name: SITE_NAME,
  url: SITE_URL,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      className={cn(
        "h-full antialiased",
        archivo.variable,
        bricolage.variable,
        instrument.variable,
        instrumentSerif.variable,
        jetbrainsMono.variable
      )}
      lang="en"
      suppressHydrationWarning
    >
      <head>
        <script
          // biome-ignore lint/security/noDangerouslySetInnerHtml: static theme-init snippet, runs before paint to avoid a theme flash
          dangerouslySetInnerHTML={{
            __html: `(function(){try{localStorage.removeItem("theme");var t=sessionStorage.getItem("theme-override");var d=t?t==="dark":window.matchMedia("(prefers-color-scheme: dark)").matches;if(d){document.documentElement.classList.add("dark")}}catch(e){}})();`,
          }}
        />
        <script
          // biome-ignore lint/security/noDangerouslySetInnerHtml: static JSON-LD structured data for search/agent crawlers
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
          type="application/ld+json"
        />
        <script
          // biome-ignore lint/security/noDangerouslySetInnerHtml: static JSON-LD structured data for search/agent crawlers
          dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteJsonLd) }}
          type="application/ld+json"
        />
      </head>
      <body className="flex min-h-full flex-col overflow-x-hidden bg-sheet font-sans text-onsheet">
        <SmoothScroll>
          <SiteHeader />
          <SiteCommandMenu />
          {children}
          <SiteFooter />
        </SmoothScroll>
      </body>
    </html>
  );
}
