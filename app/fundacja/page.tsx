import Link from "next/link";
import { FileText, Download, HeartHandshake, Heart, Check } from "lucide-react";
import PageHeader from "@/components/site/PageHeader";
import { Button } from "@/components/ui/button";
import { getReports, getStatus } from "@/lib/contentful";

const initiatives = [
  "Wraz ze Stowarzyszeniem Mudita zorganizowaliśmy 5 turnusów wytchnieniowych dla rodzin osób z niepełnosprawnościami.",
  "Uruchomiliśmy pomoc psychologiczną dla opiekunów.",
  "Rozwijamy ofertę wsparcia, która odpowiada na realne potrzeby rodzin mierzących się z niepełnosprawnością.",
];

export const revalidate = 60;
export const metadata = { title: "Fundacja — Fundacja Everest" };

const team = [
  {
    name: "Ewa Mróz",
    position: "Prezes Fundacji",
    description:
      "Z Fundacją związana od początku. Wprawna organizatorka, która uwielbia wyzwania w postaci imprezy dla kilku tysięcy osób. Kocha dzieci — wszystkie zdrowe i chore. Stara się być stale blisko problemów podopiecznych i ich rodzin.",
  },
  {
    name: "Wojciech Mróz",
    position: "Członek Zarządu",
    description:
      "Przedsiębiorca, fundator, pomysłodawca Biegu Firmowego. Dba o rozwój Fundacji, generuje nowe pomysły i z zapałem je realizuje. Ciągle w biegu — dosłownie i w przenośni.",
  },
  {
    name: "Marcin Łuczyn",
    position: "Członek Zarządu",
    description:
      "Przedsiębiorca, fundator, pomysłodawca Biegu Firmowego. Jego entuzjazm do organizacji ulicznych biegów dla firm w Polsce był punktem zapalnym dla powołania Fundacji.",
  },
];

export default async function FundacjaPage() {
  const [reports, status] = await Promise.all([getReports(), getStatus()]);

  // Wszystkie dokumenty w jednym miejscu: sprawozdania + status.
  const documents = [
    ...reports.map((r) => ({ label: `Sprawozdanie ${r.name}`, url: r.url })),
    ...(status?.url ? [{ label: status.name || "Status", url: status.url }] : []),
  ];

  return (
    <>
      <PageHeader title="Fundacja" subtitle="Nasza misja, zespół i dokumenty." />

      {/* Misja — forma edytorialna */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        {/* Lead */}
        <p className="text-xl leading-relaxed text-slate-700 dark:text-slate-300">
          Fundacja Everest powstała w 2012 roku z pasji do biegania i chęci
          niesienia pomocy. Zastanawialiśmy się, jak możemy wykorzystać naszą
          miłość do sportu, aby realnie zmieniać czyjeś życie. Tak narodził się
          pomysł Biegu Firmowego — charytatywnego wydarzenia, które od pierwszej
          edycji w 2013 roku łączy pracowników firm i ich rodziny wokół wspólnego
          celu: wsparcia dzieci w potrzebie.
        </p>

        {/* Historia Alicji — wyróżniona */}
        <figure className="my-10 rounded-xl2 border-l-4 border-accent bg-brand-50/60 dark:bg-slate-800/60 p-8">
          <figcaption className="flex items-center gap-2 text-accent">
            <Heart className="size-5" />
            <span className="text-sm font-semibold uppercase tracking-wide">
              Historia, od której się zaczęło
            </span>
          </figcaption>
          <blockquote className="mt-3 text-lg leading-relaxed text-slate-700 dark:text-slate-300">
            Naszym pierwszym motorem napędowym była Alicja — dziewczynka, dla
            której biegacze wystartowali w 1. Biegu Firmowym. Groziła jej
            amputacja nóżki, ale dzięki zebranym środkom mogła pojechać do Stanów
            Zjednoczonych na operację. Udało się — nóżka została uratowana, a Ala
            dziś dzielnie ćwiczy, marząc, by kiedyś sama pobiec w naszym biegu.
          </blockquote>
        </figure>

        {/* Wpływ — wyeksponowane liczby */}
        <p className="text-lg leading-relaxed text-slate-600 dark:text-slate-300">
          Do tej pory zorganizowaliśmy już{" "}
          <strong className="font-bold text-brand-700 dark:text-brand-300">14 edycji</strong> Biegu
          Firmowego, w których udział wzięły dziesiątki tysięcy uczestników.
          Dzięki ich zaangażowaniu udało nam się przekazać na rzecz naszych
          podopiecznych{" "}
          <strong className="font-bold text-brand-700 dark:text-brand-300">
            niespełna 5 mln złotych
          </strong>
          . W 2025 roku wróciliśmy do formuły stacjonarnej, organizując Bieg
          Firmowy w Warszawie w zupełnie nowej, nocnej odsłonie.
        </p>

        <p className="mt-6 text-lg leading-relaxed text-slate-600 dark:text-slate-300">
          Każdego roku wybieramy podopiecznych Biegu Firmowego — dzieci chore, z
          niepełnosprawnościami lub w trudnej sytuacji życiowej. To dla nich
          finansujemy intensywną rehabilitację, leczenie i sprzęt, który daje im
          szansę na większą sprawność i samodzielność.
        </p>

        {/* Rozszerzenie działań + lista inicjatyw */}
        <p className="mt-10 font-heading text-xl font-bold text-brand-900 dark:text-slate-100">
          Od 2025 roku poszerzamy nasze działania
        </p>
        <p className="mt-2 text-lg leading-relaxed text-slate-600 dark:text-slate-300">
          Rozpoczęliśmy inicjatywy, które obejmują nie tylko dzieci, ale i całe
          ich rodziny:
        </p>
        <ul className="mt-6 space-y-3">
          {initiatives.map((t) => (
            <li key={t} className="flex items-start gap-3">
              <span className="mt-0.5 grid size-6 shrink-0 place-items-center rounded-full bg-brand-100 dark:bg-slate-800 text-brand-700 dark:text-brand-300">
                <Check className="size-4" />
              </span>
              <span className="text-slate-600 dark:text-slate-300">{t}</span>
            </li>
          ))}
        </ul>

        {/* Puenta */}
        <p className="mt-10 rounded-xl2 bg-gradient-to-br from-brand-700 to-brand-900 p-8 text-center font-heading text-xl font-semibold leading-relaxed text-white">
          Naszą misją jest zadbanie o cały system rodziny dotkniętej
          niepełnosprawnością — bo tylko wtedy wsparcie staje się pełne i może
          przynieść trwałe efekty.
        </p>
      </section>

      {/* Zespół */}
      <section className="bg-brand-50/40 dark:bg-slate-900/40 py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="mb-10 text-center font-heading text-2xl font-bold text-brand-900 dark:text-slate-100 sm:text-3xl">
            Nasz zespół
          </h2>
          <div className="grid gap-6 md:grid-cols-3">
            {team.map((m) => {
              const initials = m.name
                .split(" ")
                .map((w) => w[0])
                .join("");
              return (
                <div
                  key={m.name}
                  className="flex flex-col items-center rounded-xl2 border border-brand-100 dark:border-slate-800 bg-white dark:bg-slate-900 p-8 text-center shadow-sm"
                >
                  <div className="grid size-24 place-items-center rounded-full bg-gradient-to-br from-brand-500 to-brand-800 font-heading text-2xl font-bold text-white shadow-lg">
                    {initials}
                  </div>
                  <h3 className="mt-5 font-heading text-xl font-bold text-brand-900 dark:text-slate-100">
                    {m.name}
                  </h3>
                  <p className="mt-1 text-sm font-semibold uppercase tracking-wide text-brand-500 dark:text-brand-400">
                    {m.position}
                  </p>
                  <p className="mt-4 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                    {m.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Dokumenty */}
      {documents.length > 0 && (
        <section className="mx-auto max-w-5xl px-4 py-16 sm:px-6 lg:px-8">
          <h2 className="mb-8 text-center font-heading text-2xl font-bold text-brand-900 dark:text-slate-100 sm:text-3xl">
            Dokumenty i sprawozdania
          </h2>
          <div className="grid gap-4 sm:grid-cols-2">
            {documents.map((d) => (
              <a
                key={d.label}
                href={d.url ?? "#"}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center gap-4 rounded-xl border border-brand-100 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 transition-colors hover:bg-brand-50 dark:hover:bg-slate-800"
              >
                <div className="grid size-11 shrink-0 place-items-center rounded-lg bg-brand-50 dark:bg-slate-800 text-brand-600 dark:text-brand-400 group-hover:bg-white dark:group-hover:bg-slate-900">
                  <FileText className="size-5" />
                </div>
                <span className="flex-1 font-medium text-brand-900 dark:text-slate-100">
                  {d.label}
                </span>
                <Download className="size-5 text-brand-400" />
              </a>
            ))}
          </div>
        </section>
      )}

      {/* CTA */}
      <section className="mx-auto max-w-7xl px-4 pb-16 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center gap-5 rounded-xl2 bg-gradient-to-br from-brand-700 to-brand-950 p-10 text-center text-white sm:p-14">
          <HeartHandshake className="size-10" />
          <h2 className="font-heading text-2xl font-bold sm:text-3xl">
            Dołącz do naszej misji
          </h2>
          <p className="max-w-xl text-white/80">
            Każde wsparcie — jednorazowe czy regularne — pomaga nam zadbać o całe
            rodziny naszych podopiecznych.
          </p>
          <Button asChild variant="accent" size="lg" className="mt-2">
            <Link href="/#wesprzyj">
              <HeartHandshake className="size-5" />
              Wesprzyj Fundację
            </Link>
          </Button>
        </div>
      </section>
    </>
  );
}
