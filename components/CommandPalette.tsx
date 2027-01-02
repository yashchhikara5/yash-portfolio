"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { PROFILE } from "@/lib/content";

type Action = { label: string; hint: string; run: () => void };

export function CommandPalette() {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [term, setTerm] = useState<string[]>([]);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpen((v) => !v);
      }
      if (e.key === "~" && !(e.target instanceof HTMLInputElement)) {
        setOpen(true);
        setQuery("terminal");
      }
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const restoreRef = useRef<HTMLElement | null>(null);
  useEffect(() => {
    if (open) {
      restoreRef.current = document.activeElement as HTMLElement;
      setTerm([]);
      setTimeout(() => inputRef.current?.focus(), 50);
    } else {
      setQuery("");
      restoreRef.current?.focus?.();
    }
  }, [open]);

  const actions: Action[] = useMemo(
    () => [
      { label: "Go to Projects", hint: "Hisab, Strava Sync, Fraud", run: () => router.push("/projects") },
      { label: "Go to Experience", hint: "S&P Global, Cappitech", run: () => router.push("/experience") },
      { label: "Go to About", hint: "Story, photos, training", run: () => router.push("/about") },
      { label: "Go to Contact", hint: "Email and links", run: () => router.push("/contact") },
      { label: "Download CV", hint: "PDF, one page", run: () => window.open(PROFILE.cv, "_blank") },
      { label: "Copy email", hint: PROFILE.email, run: () => navigator.clipboard?.writeText(PROFILE.email) },
      { label: "Open GitHub", hint: "github.com/yashchhikara5", run: () => window.open("https://github.com/yashchhikara5", "_blank") },
      { label: "Open LinkedIn", hint: "linkedin.com/in/yashchhikara", run: () => window.open("https://www.linkedin.com/in/yashchhikara", "_blank") },
    ],
    [router],
  );

  const filtered = actions.filter((a) =>
    a.label.toLowerCase().includes(query.toLowerCase()),
  );
  const terminalMode = query.toLowerCase().startsWith("terminal");

  const runTerminal = (cmd: string) => {
    const c = cmd.trim().toLowerCase().replace(/^terminal\s*/, "");
    const out: Record<string, string> = {
      whoami: "yash — backend engineer (.NET), S&P Global Cappitech",
      projects: "hisab · strava-sync · fraud-risk-scoring",
      contact: PROFILE.email,
      "sudo hire-me": "permission granted. see /contact",
      help: "whoami · projects · contact · sudo hire-me",
    };
    setTerm((t) => [...t, `$ ${c || "terminal"}`, out[c] ?? "try: help"]);
    setQuery("terminal ");
  };

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-[80] flex items-start justify-center bg-navy/50 px-4 pt-[12vh] backdrop-blur-sm" onClick={() => setOpen(false)}>
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Command palette"
        className="w-full max-w-xl overflow-hidden rounded-[24px] border border-white/15 bg-navy/90 text-bg shadow-[0_40px_100px_rgba(7,17,31,0.6)] backdrop-blur-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <label htmlFor="command-palette-input" className="sr-only">Command</label>
        <input
          id="command-palette-input"
          ref={inputRef}
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") {
              if (terminalMode) runTerminal(query);
              else if (filtered[0]) { filtered[0].run(); setOpen(false); }
            }
          }}
          placeholder="Type a command… (try: terminal)"
          className="w-full bg-transparent px-6 py-5 font-mono text-base text-bg outline-none placeholder:text-bg/40"
        />
        {term.length > 0 ? (
          <div className="border-t border-white/10 px-6 py-4 font-mono text-sm leading-relaxed text-aqua">
            {term.map((line, i) => <p key={i}>{line}</p>)}
          </div>
        ) : null}
        {!terminalMode ? (
          <ul className="max-h-[50vh] overflow-y-auto border-t border-white/10 p-2">
            {filtered.map((a) => (
              <li key={a.label}>
                <button
                  type="button"
                  onClick={() => { a.run(); setOpen(false); }}
                  className="flex w-full items-center justify-between rounded-2xl px-4 py-3 text-left transition-colors hover:bg-white/10"
                >
                  <span className="font-medium">{a.label}</span>
                  <span className="font-mono text-xs text-bg/45">{a.hint}</span>
                </button>
              </li>
            ))}
            {filtered.length === 0 ? (
              <li className="px-4 py-3 font-mono text-sm text-bg/45">No matches. Try “terminal”.</li>
            ) : null}
          </ul>
        ) : null}
        <p className="border-t border-white/10 px-6 py-3 font-mono text-[11px] uppercase tracking-[0.1em] text-bg/40">
          Cmd+K anywhere · Esc to close
        </p>
      </div>
    </div>
  );
}
