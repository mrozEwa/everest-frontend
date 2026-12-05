"use client";

import { useState } from "react";
import { Copy, Check } from "lucide-react";

export default function CopyButton({ text }: { text: string }) {
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    // Bez spacji — tak numer konta wkleja się poprawnie w aplikacjach bankowych.
    await navigator.clipboard.writeText(text.replace(/\s/g, ""));
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <button
      type="button"
      onClick={copy}
      aria-label={copied ? "Skopiowano" : "Kopiuj numer konta"}
      title={copied ? "Skopiowano" : "Kopiuj"}
      className="grid size-8 shrink-0 place-items-center rounded-md text-brand-600 dark:text-brand-300 transition-colors hover:bg-brand-100 dark:hover:bg-slate-700"
    >
      {copied ? <Check className="size-4" /> : <Copy className="size-4" />}
      <span className="sr-only" aria-live="polite">{copied ? "Skopiowano" : ""}</span>
    </button>
  );
}
