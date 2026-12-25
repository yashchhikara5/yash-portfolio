"use client";

import { useState } from "react";
import { Check, Copy } from "lucide-react";

export function CopyEmail({ email }: { email: string }) {
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <button
      type="button"
      onClick={copy}
      aria-live="polite"
      className="inline-flex items-center gap-2 rounded-[10px] border border-bg/35 px-3.5 py-2.5 font-mono text-xs font-medium uppercase tracking-[0.08em] text-bg transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-0.5 hover:border-bg hover:bg-bg hover:text-navy focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-aqua active:scale-[0.98]"
    >
      {copied ? <Check className="size-3.5 text-aqua" /> : <Copy className="size-3.5" />}
      {copied ? "Copied" : "Copy email"}
    </button>
  );
}
