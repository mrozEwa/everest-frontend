"use client";

import { useEffect, useState } from "react";
import { HeartHandshake, Loader2, ShieldCheck } from "lucide-react";
import { cn, formatPLN } from "@/lib/utils";
import { Button } from "@/components/ui/button";

const PRESETS = [2000, 5000, 10000, 20000]; // w groszach: 20, 50, 100, 200 zł

const GENERAL = { id: "general", name: "Cała fundacja (tam gdzie najbardziej potrzeba)" };

export type ProtegeOption = { id: string; name: string };

export default function SupportForm({
  proteges = [],
  defaultProtegeId,
}: {
  proteges?: ProtegeOption[];
  defaultProtegeId?: string;
}) {
  const options = [GENERAL, ...proteges];
  const [interval, setInterval] = useState<"once" | "month">("once");
  const [amount, setAmount] = useState<number>(5000);
  const [custom, setCustom] = useState<string>("");
  const [protegeId, setProtegeId] = useState<string>(
    defaultProtegeId && proteges.some((p) => p.id === defaultProtegeId)
      ? defaultProtegeId
      : GENERAL.id
  );
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Preselekcja podopiecznego z adresu (?protege=<id>), np. z karty podopiecznego.
  useEffect(() => {
    const pid = new URLSearchParams(window.location.search).get("protege");
    if (pid && proteges.some((p) => p.id === pid)) setProtegeId(pid);
  }, [proteges]);

  const effectiveAmount = custom
    ? Math.round(parseFloat(custom.replace(",", ".")) * 100)
    : amount;

  async function handleSubmit() {
    setError(null);
    if (!Number.isFinite(effectiveAmount) || effectiveAmount < 500) {
      setError("Podaj kwotę co najmniej 5 zł.");
      return;
    }
    setLoading(true);
    try {
      const res = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          amount: effectiveAmount,
          interval,
          protegeId,
          protegeName: options.find((o) => o.id === protegeId)?.name ?? "",
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error ?? "Coś poszło nie tak.");
      window.location.href = data.url;
    } catch (e) {
      setError(e instanceof Error ? e.message : "Coś poszło nie tak.");
      setLoading(false);
    }
  }

  return (
    <div className="mx-auto w-full max-w-lg rounded-xl2 bg-white dark:bg-slate-900 p-6 shadow-2xl shadow-brand-950/10 ring-1 ring-brand-100 dark:ring-slate-800 sm:p-8">
      {/* Przełącznik trybu */}
      <div className="grid grid-cols-2 gap-1 rounded-full bg-brand-50 dark:bg-slate-800 p-1">
        {(
          [
            ["once", "Jednorazowo"],
            ["month", "Co miesiąc"],
          ] as const
        ).map(([val, label]) => (
          <button
            key={val}
            type="button"
            onClick={() => setInterval(val)}
            className={cn(
              "rounded-full py-2.5 text-sm font-semibold transition-colors",
              interval === val
                ? "bg-brand-700 text-white shadow"
                : "text-brand-700 dark:text-brand-300 hover:bg-brand-100 dark:bg-slate-800"
            )}
          >
            {label}
          </button>
        ))}
      </div>

      {/* Kwoty */}
      <div className="mt-6 grid grid-cols-4 gap-2">
        {PRESETS.map((p) => (
          <button
            key={p}
            type="button"
            onClick={() => {
              setAmount(p);
              setCustom("");
            }}
            className={cn(
              "rounded-lg border py-3 text-sm font-semibold transition-colors",
              !custom && amount === p
                ? "border-brand-600 bg-brand-600 text-white"
                : "border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:border-brand-400"
            )}
          >
            {formatPLN(p)}
          </button>
        ))}
      </div>

      {/* Własna kwota */}
      <div className="mt-3">
        <label className="relative block">
          <span className="sr-only">Własna kwota w złotych</span>
          <input
            type="number"
            inputMode="decimal"
            min={5}
            placeholder="Inna kwota"
            value={custom}
            onChange={(e) => setCustom(e.target.value)}
            className="w-full rounded-lg border border-slate-200 dark:border-slate-700 py-3 pl-4 pr-12 text-sm outline-none focus:border-brand-500 focus:ring-2 focus:ring-brand-200"
          />
          <span className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-sm text-slate-400 dark:text-slate-500">
            zł
          </span>
        </label>
      </div>

      {/* Podopieczny */}
      <div className="mt-4">
        <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">
          Chcę wesprzeć
        </label>
        <select
          value={protegeId}
          onChange={(e) => setProtegeId(e.target.value)}
          className="w-full rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 py-3 px-4 text-sm outline-none focus:border-brand-500 focus:ring-2 focus:ring-brand-200"
        >
          {options.map((p) => (
            <option key={p.id} value={p.id}>
              {p.name}
            </option>
          ))}
        </select>
      </div>

      {error && (
        <p className="mt-4 rounded-lg bg-red-50 px-3 py-2 text-sm text-red-700">
          {error}
        </p>
      )}

      <Button
        type="button"
        variant="accent"
        size="lg"
        className="mt-6 w-full"
        onClick={handleSubmit}
        disabled={loading}
      >
        {loading ? (
          <Loader2 className="size-5 animate-spin" />
        ) : (
          <HeartHandshake className="size-5" />
        )}
        {interval === "month" ? "Wspieram co miesiąc" : "Wpłacam"}{" "}
        {Number.isFinite(effectiveAmount) && effectiveAmount >= 500
          ? formatPLN(effectiveAmount)
          : ""}
      </Button>

      <p className="mt-4 flex items-center justify-center gap-1.5 text-xs text-slate-400 dark:text-slate-500">
        <ShieldCheck className="size-4" />
        Bezpieczna płatność obsługiwana przez Stripe
      </p>
    </div>
  );
}
