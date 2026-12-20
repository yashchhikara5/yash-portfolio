import { About } from "@/components/About";
import { BootLoader } from "@/components/BootLoader";
import { Builder } from "@/components/Builder";
import { Contact } from "@/components/Contact";
import { Dock } from "@/components/Dock";
import { Experience } from "@/components/Experience";
import { Hero } from "@/components/Hero";
import { Marquee } from "@/components/Marquee";
import { ProgressRail } from "@/components/ProgressRail";
import { Projects } from "@/components/Projects";
import { Services } from "@/components/Services";

export default function Home() {
  return (
    <>
      <BootLoader />
      <ProgressRail />
      <main className="relative overflow-x-clip bg-bg font-sans text-ink">
        <Hero />
        <Marquee />
        <About />
        <Experience />
        <Services />
        <Projects />
        <Contact />
      </main>
      <Dock />
      <Builder />
    </>
  );
}
