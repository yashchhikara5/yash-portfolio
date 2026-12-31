"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight } from "lucide-react";
import { PAGES, PROFILE } from "@/lib/content";

function isActive(pathname: string, href: string) {
  return pathname === href || pathname.startsWith(`${href}/`) || pathname === href.replace(/\/$/, "");
}

export function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    if (open) {
      setMounted(true);
    } else {
      const t = setTimeout(() => setMounted(false), 350);
      return () => clearTimeout(t);
    }
  }, [open]);

  useEffect(() => {
    let lastY = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 24);
      setHidden(y > 320 && y > lastY + 8 && !open);
      if (y < lastY - 8 || y < 320) setHidden(false);
      lastY = y;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [open]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
    <header
      className={`sticky top-0 z-[60] border-b border-bg/10 text-bg transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] will-change-transform ${
        open ? "bg-navy" : "bg-navy/90 backdrop-blur-xl"
      } ${open ? "" : hidden ? "-translate-y-full" : "translate-y-0"} ${scrolled ? "shadow-[0_12px_40px_rgba(7,17,31,0.35)]" : ""}`}
    >
      <div
        className={`mx-auto flex max-w-[1480px] items-center justify-between gap-6 px-6 transition-all duration-500 sm:px-8 ${
          scrolled && !open ? "min-h-[60px]" : "min-h-[76px]"
        }`}
      >
        <Link
          href="/"
          className="flex min-w-max flex-col leading-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-aqua"
        >
          <span className="text-base font-extrabold tracking-[-0.035em] text-bg">
            Yash Chhikara <span className="text-aqua">.</span>
          </span>
          <span className="mt-1.5 hidden font-mono text-[10px] uppercase tracking-[0.14em] text-bg/50 sm:block">
            Backend engineer · .NET
          </span>
        </Link>

        <nav aria-label="Primary" className="ml-auto hidden h-[76px] items-center gap-8 lg:flex xl:gap-10">
          {PAGES.map((p) => {
            const active = isActive(pathname, p.href);
            return (
              <Link
                key={p.href}
                href={p.href}
                aria-current={active ? "page" : undefined}
                className={`relative flex h-full items-center font-mono text-xs font-medium uppercase tracking-[0.1em] transition-colors duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-aqua ${
                  active ? "text-white" : "text-bg/65 hover:text-white"
                }`}
              >
                {p.label}
                <span
                  className={`absolute inset-x-0 bottom-0 h-0.5 origin-left bg-aqua transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                    active ? "scale-x-100" : "scale-x-0"
                  }`}
                />
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-3">
          <span className="hidden items-center gap-2 font-mono text-[11px] uppercase tracking-[0.1em] text-bg/60 xl:flex">
            <span className="size-1.5 rounded-full bg-aqua shadow-[0_0_0_4px_rgba(45,226,197,0.14)]" />
            Building at S&amp;P Global
          </span>
          <a
            href={PROFILE.cv}
            download=""
            className="hidden items-center gap-5 rounded-[10px] border border-bg/40 px-3.5 py-2.5 font-mono text-xs font-medium uppercase tracking-[0.08em] text-bg transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-0.5 hover:border-bg hover:bg-bg hover:text-navy focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-aqua sm:inline-flex"
          >
            CV
            <ArrowUpRight className="size-3.5" />
          </a>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? "Close menu" : "Open menu"}
            className="flex size-11 flex-col items-center justify-center gap-[5px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-aqua lg:hidden"
          >
            <span
              className={`block h-px w-[21px] bg-white transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                open ? "translate-y-[3px] rotate-45" : ""
              }`}
            />
            <span
              className={`block h-px w-[21px] bg-white transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                open ? "-translate-y-[3px] -rotate-45" : ""
              }`}
            />
          </button>
        </div>
      </div>

    </header>

      {mounted ? (
        <>
        <button
          type="button"
          aria-label="Close menu"
          onClick={() => setOpen(false)}
          className={`fixed inset-0 z-40 bg-navy/30 backdrop-blur-[2px] transition-opacity duration-300 lg:hidden ${
            open ? "opacity-100" : "pointer-events-none opacity-0"
          }`}
        />
        <div
          id="mobile-nav"
          aria-hidden={!open}
          className={`fixed right-4 top-[88px] z-50 w-[min(320px,calc(100vw-2rem))] origin-top-right overflow-y-auto rounded-[24px] border border-white/15 bg-navy/80 p-5 text-bg shadow-[0_32px_80px_rgba(7,17,31,0.55)] backdrop-blur-2xl transition-all duration-350 ease-[cubic-bezier(0.22,1,0.36,1)] lg:hidden ${
            open ? "visible scale-100 translate-y-0 opacity-100" : "invisible scale-95 -translate-y-2 opacity-0"
          }`}
        >
          <nav aria-label="Mobile">
            <ul className="space-y-1">
              {[{ href: "/", label: "Home" }, ...PAGES].map((p, i) => {
                const active = p.href === "/" ? pathname === "/" : isActive(pathname, p.href);
                return (
                  <li
                    key={p.href}
                    style={{ transitionDelay: `${Math.min(i * 60, 360)}ms` }}
                    className={`transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] will-change-transform ${
                      open ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"
                    }`}
                  >
                    <Link
                      href={p.href}
                      aria-current={active ? "page" : undefined}
                      onClick={() => setOpen(false)}
                      className={`flex items-center justify-between rounded-2xl px-4 py-3.5 font-mono text-sm font-medium uppercase tracking-[0.1em] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-aqua ${
                        active ? "bg-white/10 text-aqua" : "text-bg/80 hover:bg-white/5 hover:text-white"
                      }`}
                    >
                      {p.label}
                      <span className="font-mono text-xs text-bg/35">0{i + 1}</span>
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>
          <div className="mt-4 flex flex-wrap items-center gap-4 border-t border-white/10 px-2 pt-4">
            <a
              href={PROFILE.cv}
              download=""
              className="inline-flex items-center gap-4 rounded-[10px] border border-bg/40 px-4 py-3 font-mono text-xs font-medium uppercase tracking-[0.08em] text-bg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-aqua"
            >
              Download CV
              <ArrowUpRight className="size-3.5" />
            </a>
            <span className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.1em] text-bg/50">
              <span className="size-1.5 rounded-full bg-aqua" />
              Building at S&amp;P Global
            </span>
          </div>
        </div>
        </>
      ) : null}
    </>
  );
}
