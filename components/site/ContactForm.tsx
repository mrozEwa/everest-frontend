"use client";

import { useState } from "react";
import { User, Mail, Loader2, CheckCircle2, Send } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function ContactForm() {
  const [status, setStatus] = useState<"idle" | "loading" | "ok" | "error">(
    "idle"
  );
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("loading");
    setError(null);

    const form = e.currentTarget;
    const data = new FormData(form);
    // FormSubmit (jak na poprzedniej stronie) — działa bez kluczy API.
    const payload = {
      name: data.get("name"),
      email: data.get("email"),
      message: data.get("message"),
      _honey: data.get("company"), // honeypot: FormSubmit odrzuca wypełnione
      _subject: "Nowa wiadomość ze strony",
      _template: "table",
      _captcha: "false",
    };

    try {
      const res = await fetch(
        "https://formsubmit.co/ajax/ewa@fundacjaeverest.pl",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
          },
          body: JSON.stringify(payload),
        }
      );
      const json = await res.json();
      if (!res.ok || String(json.success) !== "true") {
        throw new Error("Nie udało się wysłać wiadomości.");
      }
      setStatus("ok");
      form.reset();
    } catch (err) {
      setStatus("error");
      setError(
        err instanceof Error
          ? err.message
          : "Nie udało się wysłać wiadomości. Spróbuj ponownie."
      );
    }
  }

  if (status === "ok") {
    return (
      <div className="flex h-full flex-col items-center justify-center rounded-xl2 border border-brand-100 dark:border-slate-800 bg-white dark:bg-slate-900 p-10 text-center shadow-sm">
        <CheckCircle2 className="size-14 text-green-500" />
        <h3 className="mt-5 font-heading text-xl font-bold text-brand-900 dark:text-slate-100">
          Dziękujemy za wiadomość!
        </h3>
        <p className="mt-2 text-slate-600 dark:text-slate-300">
          Odezwiemy się najszybciej, jak to możliwe.
        </p>
        <Button
          type="button"
          variant="ghost"
          className="mt-6"
          onClick={() => setStatus("idle")}
        >
          Napisz kolejną
        </Button>
      </div>
    );
  }

  return (
    <div className="rounded-xl2 border border-brand-100 dark:border-slate-800 bg-white dark:bg-slate-900 p-8 shadow-sm">
      <h2 className="font-heading text-xl font-bold text-brand-900 dark:text-slate-100">
        Napisz do nas
      </h2>
      <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
        Masz pytanie lub chcesz nawiązać współpracę? Wypełnij formularz.
      </p>

      <form onSubmit={handleSubmit} className="mt-6 space-y-4">
        {/* Honeypot — ukryte pole; boty je wypełnią, ludzie nie */}
        <input
          type="text"
          name="company"
          tabIndex={-1}
          autoComplete="off"
          aria-hidden="true"
          className="absolute left-[-9999px] h-0 w-0 opacity-0"
        />
        <label className="block">
          <span className="mb-1.5 block text-sm font-medium text-brand-900 dark:text-slate-100">
            Twoje imię
          </span>
          <div className="relative">
            <User className="pointer-events-none absolute left-3 top-1/2 size-5 -translate-y-1/2 text-slate-400 dark:text-slate-500" />
            <input
              name="name"
              type="text"
              required
              autoComplete="name"
              className="w-full rounded-lg border border-slate-200 dark:border-slate-700 py-3 pl-11 pr-4 text-sm outline-none focus:border-brand-500 focus:ring-2 focus:ring-brand-200"
              placeholder="Jan Kowalski"
            />
          </div>
        </label>

        <label className="block">
          <span className="mb-1.5 block text-sm font-medium text-brand-900 dark:text-slate-100">
            Adres e-mail
          </span>
          <div className="relative">
            <Mail className="pointer-events-none absolute left-3 top-1/2 size-5 -translate-y-1/2 text-slate-400 dark:text-slate-500" />
            <input
              name="email"
              type="email"
              required
              autoComplete="email"
              className="w-full rounded-lg border border-slate-200 dark:border-slate-700 py-3 pl-11 pr-4 text-sm outline-none focus:border-brand-500 focus:ring-2 focus:ring-brand-200"
              placeholder="jan@przyklad.pl"
            />
          </div>
        </label>

        <label className="block">
          <span className="mb-1.5 block text-sm font-medium text-brand-900 dark:text-slate-100">
            Wiadomość
          </span>
          <textarea
            name="message"
            required
            rows={5}
            className="w-full resize-y rounded-lg border border-slate-200 dark:border-slate-700 px-4 py-3 text-sm outline-none focus:border-brand-500 focus:ring-2 focus:ring-brand-200"
            placeholder="W czym możemy pomóc?"
          />
        </label>

        {status === "error" && error && (
          <p className="rounded-lg bg-red-50 px-3 py-2 text-sm text-red-700">
            {error}
          </p>
        )}

        <Button
          type="submit"
          variant="primary"
          size="lg"
          className="w-full"
          disabled={status === "loading"}
        >
          {status === "loading" ? (
            <Loader2 className="size-5 animate-spin" />
          ) : (
            <Send className="size-5" />
          )}
          Wyślij wiadomość
        </Button>
      </form>
    </div>
  );
}
