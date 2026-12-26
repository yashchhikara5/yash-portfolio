import type { Metadata } from "next";
import { ArrowRight } from "lucide-react";
import { Button, Eyebrow } from "@/components/primitives";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Page not found",
  description: "The page may be old, or the page may have moved. Go back to the home page or view the projects.",
  noIndex: true,
});

export default function NotFound() {
  return (
    <section className="relative overflow-hidden bg-navy text-bg">
      <div className="atmosphere" aria-hidden />
      <div className="relative mx-auto flex min-h-[70vh] max-w-[1480px] flex-col justify-center px-6 py-20 sm:px-8">
        <Eyebrow dark>— 404</Eyebrow>
        <h1 className="mt-6 max-w-4xl text-[clamp(2.6rem,5.6vw,5.6rem)] font-bold leading-[0.94] tracking-[-0.055em]">
          This page is not{" "}
          <span className="block bg-[linear-gradient(110deg,#ffffff_8%,#86a5ff_54%,#2de2c5_105%)] bg-clip-text text-transparent">
            in the pipeline.
          </span>
        </h1>
        <p className="mt-7 max-w-xl text-base leading-relaxed text-bg/65 sm:text-lg">
          The link may be old, or the page may have moved. The work, experience and contact pages are all one click
          away.
        </p>
        <div className="mt-9 flex flex-wrap gap-3">
          <Button href="/" icon={<ArrowRight className="size-4" />}>
            Back to home
          </Button>
          <Button href="/projects" variant="ghost" icon={<ArrowRight className="size-4" />}>
            View projects
          </Button>
        </div>
      </div>
    </section>
  );
}
