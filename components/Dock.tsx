"use client";

import { useEffect } from "react";
import { Pause, Play, Power, Clapperboard, Square } from "lucide-react";
import { agentStore, useAgentSettings } from "@/lib/agent-store";
import { requestTour, stopTour } from "@/lib/tour";
import { dockBtn } from "./ui";

export function Dock() {
  const { enabled, paused, touring, count, booted } = useAgentSettings();

  const toggleAgents = () => {
    const enabled = !agentStore.getSettings().enabled;
    agentStore.set({ enabled, paused: false });
    try {
      window.localStorage.setItem("agents", enabled ? "on" : "off");
    } catch {
      /* storage blocked: the toggle still works for this visit */
    }
  };
  const togglePause = () => agentStore.set({ paused: !agentStore.getSettings().paused });
  const toggleTour = () => (agentStore.getSettings().touring ? stopTour() : requestTour());

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      const k = e.key.toLowerCase();
      if (k === "a") toggleAgents();
      else if (k === "p" && agentStore.getSettings().enabled) togglePause();
      else if (k === "t") toggleTour();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const status = !enabled ? "offline" : paused ? "paused" : "live";

  return (
    <div
      className="fixed bottom-4 left-1/2 z-[85] -translate-x-1/2 transition-[opacity,transform] duration-500"
      style={{ opacity: booted ? 1 : 0, transform: `translate(-50%, ${booted ? 0 : 12}px)` }}
    >
      <div
        role="toolbar"
        aria-label="Agent controls"
        className="flex items-center gap-0.5 rounded-full border border-line-strong bg-card/95 p-1 pl-3 shadow-[0_12px_40px_-16px_rgb(42_10_12/0.45)] backdrop-blur"
      >
        <span className="mr-1.5 flex items-center gap-2 font-mono text-[10.5px] uppercase tracking-[0.08em] text-muted">
          <span className="relative flex size-1.5">
            {status === "live" && <span className="absolute inset-0 animate-ping rounded-full bg-emerald-500 opacity-60" />}
            <span
              className={`relative size-1.5 rounded-full ${
                status === "live" ? "bg-emerald-500" : status === "paused" ? "bg-amber-500" : "bg-ink/25"
              }`}
            />
          </span>
          <span className="tabular-nums text-ink">{count}</span>
          <span className="hidden sm:inline">agents {status}</span>
        </span>
        <button
          type="button"
          className={dockBtn}
          onClick={togglePause}
          disabled={!enabled}
          aria-label={paused ? "Resume agents" : "Pause agents"}
          title="Pause (P)"
        >
          {paused ? <Play className="size-3.5" /> : <Pause className="size-3.5" />}
        </button>
        <button type="button" className={dockBtn} onClick={toggleAgents} aria-pressed={enabled} title="Toggle agents (A)">
          <Power className="size-3.5" />
          <span className="hidden sm:inline">{enabled ? "Agents on" : "Agents off"}</span>
        </button>
        <button
          type="button"
          onClick={toggleTour}
          title="Auto-scroll tour for screen recording (T)"
          className={`${dockBtn} ${touring ? "bg-ink text-bg hover:bg-rust hover:text-bg" : "text-ink"}`}
        >
          {touring ? <Square className="size-3" /> : <Clapperboard className="size-3.5" />}
          {touring ? "Stop" : "Tour"}
        </button>
      </div>
    </div>
  );
}
