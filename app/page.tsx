import Interstitial from "@/components/Interstitial";
import ScrollRail, { type RailSection } from "@/components/ScrollRail";
import About from "@/components/sections/About";
import Contact from "@/components/sections/Contact";
import Experience from "@/components/sections/Experience";
import GitHubStack from "@/components/sections/GitHubStack";
import Hero from "@/components/sections/Hero";
import OpenSource from "@/components/sections/OpenSource";
import Projects from "@/components/sections/Projects";

const railSections: RailSection[] = [
  { id: "hero", index: "00", label: "Intro" },
  { id: "about", index: "01", label: "About" },
  { id: "experience", index: "02", label: "Experience" },
  { id: "stack", index: "03", label: "GitHub & Stack" },
  { id: "oss", index: "04", label: "Open Source" },
  { id: "projects", index: "05", label: "Projects" },
  { id: "contact", index: "06", label: "Contact" },
];

export default function Page() {
  return (
    <div className="relative min-h-screen">
      <ScrollRail sections={railSections} />

      <main>
        <Hero />
        <About />
        <Experience />
        <Interstitial statement="Still shipping." subLabel="02 / Next up" />
        <GitHubStack />
        <OpenSource />
        <Interstitial statement="Curiosity > resume." subLabel="04 / Next up" />
        <Projects />
        <Contact />
      </main>
    </div>
  );
}
