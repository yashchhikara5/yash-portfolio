import { Approach } from "@/components/Approach";
import { Beyond } from "@/components/Beyond";
import { Contact } from "@/components/Contact";
import { Hero } from "@/components/Hero";
import { Impact } from "@/components/Impact";
import { Journey } from "@/components/Journey";
import { Projects } from "@/components/Projects";
import { SiteHeader } from "@/components/SiteHeader";
import { Skills } from "@/components/Skills";
import { Story } from "@/components/Story";
import { Work } from "@/components/Work";

export default function Home() {
  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-lg focus:bg-ink focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-bg"
      >
        Skip to content
      </a>
      <SiteHeader />
      <main id="main" className="bg-bg font-sans text-ink">
        <Hero />
        <Story />
        <Work />
        <Impact />
        <Projects />
        <Approach />
        <Skills />
        <Journey />
        <Beyond />
        <Contact />
      </main>
    </>
  );
}
