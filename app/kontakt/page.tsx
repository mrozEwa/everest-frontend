import { Mail, MapPin, Landmark, HeartHandshake } from "lucide-react";
import Link from "next/link";
import PageHeader from "@/components/site/PageHeader";
import ContactForm from "@/components/site/ContactForm";
import CopyButton from "@/components/site/CopyButton";
import { Button } from "@/components/ui/button";

export const metadata = { title: "Kontakt — Fundacja Everest" };

export default function KontaktPage() {
  return (
    <>
      <PageHeader
        title="Kontakt"
        subtitle="Masz pytanie lub chcesz nawiązać współpracę? Napisz do nas."
      />

      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-6 lg:grid-cols-2">
          {/* Lewa kolumna: dane + konto */}
          <div className="space-y-6">
            <div className="rounded-xl2 border border-brand-100 dark:border-slate-800 bg-white dark:bg-slate-900 p-8 shadow-sm">
              <h2 className="font-heading text-xl font-bold text-brand-900 dark:text-slate-100">
                Fundacja Everest
              </h2>
              <ul className="mt-6 space-y-4 text-slate-600 dark:text-slate-300">
                <li className="flex items-start gap-3">
                  <MapPin className="mt-0.5 size-5 shrink-0 text-brand-600 dark:text-brand-400" />
                  <span>ul. Wielka 67, 53-340 Wrocław</span>
                </li>
                <li className="flex items-start gap-3">
                  <Mail className="mt-0.5 size-5 shrink-0 text-brand-600 dark:text-brand-400" />
                  <a
                    href="mailto:ewa@fundacjaeverest.pl"
                    className="hover:text-brand-700"
                  >
                    ewa@fundacjaeverest.pl
                  </a>
                </li>
              </ul>
            </div>

            <div className="rounded-xl2 border border-brand-100 dark:border-slate-800 bg-white dark:bg-slate-900 p-8 shadow-sm">
              <div className="flex items-center gap-3">
                <Landmark className="size-6 text-brand-600 dark:text-brand-400" />
                <h2 className="font-heading text-xl font-bold text-brand-900 dark:text-slate-100">
                  Numer konta
                </h2>
              </div>
              <p className="mt-4 flex items-center justify-between gap-2 rounded-lg bg-brand-50 dark:bg-slate-800 py-2 pl-4 pr-2 font-mono text-brand-800 dark:text-slate-200">
                41 1140 1140 0000 3822 7400 1006
                <CopyButton text="41 1140 1140 0000 3822 7400 1006" />
              </p>
              <p className="mt-3 text-sm text-slate-500 dark:text-slate-400">
                Z dopiskiem: na leczenie i rehabilitację podopiecznego (imię i
                nazwisko).
              </p>
            </div>
          </div>

          {/* Prawa kolumna: formularz */}
          <div id="formularz" className="scroll-mt-24">
            <ContactForm />
          </div>
        </div>

        {/* CTA */}
        <div className="mt-10 flex flex-col items-center gap-4 rounded-xl2 bg-gradient-to-br from-brand-700 to-brand-900 p-10 text-center text-white">
          <HeartHandshake className="size-10" />
          <h2 className="font-heading text-2xl font-bold">
            Chcesz pomóc od razu?
          </h2>
          <p className="max-w-xl text-white/80">
            Możesz wesprzeć naszych podopiecznych online — jednorazowo albo co
            miesiąc.
          </p>
          <Button asChild variant="accent" size="lg" className="mt-2">
            <Link href="/#wesprzyj">
              <HeartHandshake className="size-5" />
              Wesprzyj
            </Link>
          </Button>
        </div>
      </section>
    </>
  );
}
