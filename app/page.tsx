import Interstitial from "@/components/Interstitial";
import About from "@/components/sections/About";
import Contact from "@/components/sections/Contact";
import Experience from "@/components/sections/Experience";
import GitHubStack from "@/components/sections/GitHubStack";
import Hero from "@/components/sections/Hero";
import OpenSource from "@/components/sections/OpenSource";
import Projects from "@/components/sections/Projects";

export default function Page() {
  return (
    <div className="relative min-h-screen">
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
