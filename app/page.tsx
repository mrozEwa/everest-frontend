import Link from "next/link";
import Hero from "@/components/site/Hero";
import NewsSlider from "@/components/site/NewsSlider";
import WaysToHelp from "@/components/site/WaysToHelp";
import SupportForm from "@/components/support/SupportForm";
import { getNews, getProteges } from "@/lib/contentful";
import {
  HeartHandshake,
  Coins,
  Footprints,
  Sparkles,
  Receipt,
  ArrowRight,
} from "lucide-react";

export const revalidate = 60;

const stats = [
  { icon: Coins, value: "~5 mln zł", label: "na leczenie i rehabilitację" },
  { icon: Footprints, value: "14", label: "edycji Biegu Firmowego" },
  { icon: Sparkles, value: "od 2012", label: "roku pomagamy rodzinom" },
];

export default async function Home() {
  const [news, proteges] = await Promise.all([getNews(), getProteges()]);
  const protegeOptions = proteges.map((p) => ({
    id: p.id,
    name: `${p.name} ${p.surname}`.trim(),
  }));

  return (
    <>
      <Hero />

      {/* O fundacji + statystyki */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-4xl">
          <h2 className="text-center font-heading text-3xl font-bold text-brand-900 dark:text-slate-100 sm:text-4xl">
            O Fundacji Everest
          </h2>
          <div className="mt-8 space-y-5 text-lg leading-relaxed text-slate-600 dark:text-slate-300">
            <p>
              Fundacja Everest powstała w 2012 roku. Inspiracją do jej utworzenia
              była nasza pasja — bieganie. Zastanawialiśmy się, jak można pomóc
              innym, wykorzystując nasze zamiłowanie do sportu i biegania.
              Zainspirowani setkami przebiegniętych kilometrów powołaliśmy do
              życia pomysł organizacji charytatywnego Biegu Firmowego.
            </p>
            <p>
              Od 2025 roku Fundacja Everest zaangażowała się również w opiekę
              wytchnieniową oraz pomoc psychologiczną dla opiekunów podopiecznych
              Fundacji. Naszą misją jest zadbać o całą rodzinę, która doświadcza
              życia z niepełnosprawnością.
            </p>
            <p className="font-semibold text-brand-800 dark:text-slate-200">
              Prawie 5 milionów złotych udało nam się przekazać na leczenie i
              rehabilitację podopiecznych Fundacji Everest przez 14 edycji Biegu
              Firmowego.
            </p>
          </div>
        </div>

        <div className="mt-14 grid gap-6 sm:grid-cols-3">
          {stats.map((s) => (
            <div
              key={s.label}
              className="rounded-xl2 border border-brand-100 dark:border-slate-800 bg-brand-50/50 dark:bg-slate-800/50 p-8 text-center"
            >
              <s.icon className="mx-auto size-8 text-brand-600 dark:text-brand-400" />
              <div className="mt-4 font-heading text-4xl font-bold text-brand-900 dark:text-slate-100">
                {s.value}
              </div>
              <div className="mt-1 text-sm uppercase tracking-wide text-slate-500 dark:text-slate-400">
                {s.label}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Slider aktualności */}
      <section id="aktualnosci" className="scroll-mt-24 bg-brand-50/40 dark:bg-slate-900/40 py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-12 flex flex-col items-center justify-between gap-4 sm:flex-row">
            <h2 className="font-heading text-3xl font-bold text-brand-900 dark:text-slate-100 sm:text-4xl">
              Najnowsze aktualności
            </h2>
            <Link
              href="/aktualnosci"
              className="inline-flex items-center gap-1 font-semibold text-brand-700 dark:text-brand-300 hover:text-brand-500"
            >
              Zobacz wszystkie
              <ArrowRight className="size-4" />
            </Link>
          </div>
          <NewsSlider items={news} />
        </div>
      </section>

      {/* Jak pomagamy / jak uzyskać pomoc */}
      <section id="pomoc" className="mx-auto max-w-7xl scroll-mt-24 px-4 py-20 sm:px-6 lg:px-8">
        <WaysToHelp />
      </section>

      {/* Sekcja wsparcia */}
      <section
        id="wesprzyj"
        className="scroll-mt-24 bg-gradient-to-br from-brand-800 to-brand-950 py-20"
      >
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
          <div className="text-white">
            <span className="inline-block rounded-full bg-white/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest">
              Wesprzyj
            </span>
            <h2 className="mt-5 font-heading text-3xl font-bold sm:text-4xl">
              Twoja wpłata zmienia życie
            </h2>
            <p className="mt-5 text-lg leading-relaxed text-white/80">
              Wybierz kwotę i zdecyduj, kogo chcesz wesprzeć — konkretnego
              podopiecznego lub całą fundację. Możesz pomóc jednorazowo albo
              ustawić comiesięczne wsparcie, które daje nam stabilność.
            </p>
            <ul className="mt-8 space-y-3 text-white/90">
              {[
                "Wpłata trafia dokładnie tam, gdzie chcesz",
                "Bezpieczna płatność kartą, BLIK, Google Pay",
                "Potwierdzenie i podziękowanie na e-mail",
              ].map((t) => (
                <li key={t} className="flex items-center gap-3">
                  <span className="grid size-6 place-items-center rounded-full bg-accent/90">
                    <HeartHandshake className="size-3.5" />
                  </span>
                  {t}
                </li>
              ))}
            </ul>
          </div>

          <SupportForm proteges={protegeOptions} />
        </div>
      </section>

      {/* 1,5% podatku / KRS */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center gap-6 rounded-xl2 border border-brand-100 dark:border-slate-800 bg-brand-50/50 dark:bg-slate-800/50 p-10 text-center sm:flex-row sm:text-left">
          <div className="grid size-16 shrink-0 place-items-center rounded-full bg-brand-600 text-white">
            <Receipt className="size-8" />
          </div>
          <div className="flex-1">
            <h3 className="font-heading text-2xl font-bold text-brand-900 dark:text-slate-100">
              Przekaż 1,5% podatku
            </h3>
            <p className="mt-2 text-slate-600 dark:text-slate-300">
              Rozliczając PIT, wpisz nasz numer KRS. To nic nie kosztuje, a dla
              nas znaczy bardzo wiele.
            </p>
          </div>
          <div className="rounded-xl bg-white dark:bg-slate-900 px-6 py-4 shadow-sm ring-1 ring-brand-100 dark:ring-slate-800">
            <div className="text-xs uppercase tracking-wide text-slate-400 dark:text-slate-500">
              KRS
            </div>
            <div className="font-heading text-2xl font-bold tracking-wider text-brand-900 dark:text-slate-100">
              0000443682
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
