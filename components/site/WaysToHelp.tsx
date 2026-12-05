import Link from "next/link";
import {
  HeartHandshake,
  Footprints,
  HandHeart,
  ArrowRight,
  ArrowUpRight,
  Mail,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import CopyButton from "@/components/site/CopyButton";

const VOLUNTEER_FORM =
  "https://docs.google.com/forms/d/e/1FAIpQLSec4AoAjCwynf77AGoQjJpCKKfGTzmnA2U4ULNSyuuF90pH4g/viewform";

const cards = [
  {
    icon: HeartHandshake,
    title: "Wpłać darowiznę",
    text: "Wesprzyj leczenie i rehabilitację podopiecznych — online w kilka sekund albo przelewem na konto Fundacji.",
    note: "41 1140 1140 0000 3822 7400 1006",
    cta: { label: "Wesprzyj", href: "/#wesprzyj", external: false },
    accent: true,
  },
  {
    icon: Footprints,
    title: "Pobiegnij z nami",
    text: "Łączy nas wspólny cel — pomoc dzieciom chorym i niepełnosprawnym. Biegnij i pomagaj razem z tysiącem innych firm!",
    cta: { label: "Bieg Firmowy", href: "https://biegfirmowy.pl", external: true },
  },
  {
    icon: HandHeart,
    title: "Zostań wolontariuszem",
    text: "Spędź kilka dni na turnusie wytchnieniowym, towarzysząc dzieciom i dorosłym z niepełnosprawnością i tworząc atmosferę akceptacji.",
    cta: { label: "Zgłoś się", href: VOLUNTEER_FORM, external: true },
  },
];

export default function WaysToHelp() {
  return (
    <div>
      <h2 className="text-center font-heading text-3xl font-bold text-brand-900 dark:text-slate-100 sm:text-4xl">
        Jak możesz pomóc
      </h2>
      <p className="mx-auto mt-4 max-w-2xl text-center text-lg text-slate-600 dark:text-slate-300">
        Każda forma wsparcia się liczy. Wybierz tę, która pasuje właśnie Tobie.
      </p>

      <div className="mt-12 grid gap-6 md:grid-cols-3">
        {cards.map((c) => (
          <div
            key={c.title}
            className="flex flex-col rounded-xl2 border border-brand-100 dark:border-slate-800 bg-white dark:bg-slate-900 p-8 shadow-sm transition-shadow hover:shadow-lg"
          >
            <div className="grid size-14 place-items-center rounded-2xl bg-brand-50 dark:bg-slate-800 text-brand-600 dark:text-brand-400">
              <c.icon className="size-7" />
            </div>
            <h3 className="mt-5 font-heading text-xl font-bold text-brand-900 dark:text-slate-100">
              {c.title}
            </h3>
            <p className="mt-3 flex-1 leading-relaxed text-slate-600 dark:text-slate-300">{c.text}</p>
            {c.note && (
              <p className="mt-4 flex items-center justify-between gap-2 rounded-lg bg-brand-50 dark:bg-slate-800 py-1 pl-3 pr-1 font-mono text-sm tracking-wide text-brand-800 dark:text-slate-200">
                {c.note}
                <CopyButton text={c.note} />
              </p>
            )}
            <div className="mt-6">
              {c.cta.external ? (
                <Button asChild variant={c.accent ? "accent" : "ghost"} size="sm">
                  <a href={c.cta.href} target="_blank" rel="noopener noreferrer">
                    {c.cta.label}
                    <ArrowUpRight className="size-4" />
                  </a>
                </Button>
              ) : (
                <Button asChild variant={c.accent ? "accent" : "ghost"} size="sm">
                  <Link href={c.cta.href}>
                    {c.cta.label}
                    <ArrowRight className="size-4" />
                  </Link>
                </Button>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Pas: potrzebujesz pomocy? */}
      <div className="mt-8 grid items-center gap-8 rounded-xl2 bg-gradient-to-br from-brand-700 to-brand-900 p-8 text-white shadow-xl sm:p-10 lg:grid-cols-[1fr_auto]">
        <div>
          <h3 className="font-heading text-2xl font-bold">
            Potrzebujesz pomocy?
          </h3>
          <p className="mt-3 max-w-2xl leading-relaxed text-white/90">
            Fundacja pomaga dzieciom chorym i niepełnosprawnym w trudnej sytuacji
            życiowej — finansujemy leczenie, rehabilitację i sprzęt. Jeśli
            potrzebujesz wsparcia, napisz do nas i dołącz: opis sytuacji
            zdrowotnej i rodzinnej, informację o potrzebnej pomocy, zdjęcie
            dziecka oraz dokumentację medyczną.
          </p>
        </div>
        <Button asChild variant="accent" size="lg" className="shrink-0">
          <Link href="/kontakt#formularz">
            <Mail className="size-5" />
            Napisz do nas
          </Link>
        </Button>
      </div>
    </div>
  );
}
