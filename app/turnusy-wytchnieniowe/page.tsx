import Link from "next/link";
import { CalendarDays, ClipboardList, HeartHandshake } from "lucide-react";
import PageHeader from "@/components/site/PageHeader";
import RichText from "@/components/RichText";
import TurnusyOverview from "@/components/site/TurnusyOverview";
import { Button } from "@/components/ui/button";
import { getContentByTitle } from "@/lib/contentful";

export const revalidate = 60;
export const metadata = {
  title: "Turnusy wytchnieniowe — Fundacja Everest",
};

export default async function TurnusyPage() {
  const [zapisy, terminarz] = await Promise.all([
    getContentByTitle("turnusy-zapisy"),
    getContentByTitle("turnusy-terminarz"),
  ]);

  return (
    <>
      <PageHeader
        title="Turnusy wytchnieniowe"
        subtitle="Chwila oddechu dla opiekunów i wyjątkowy czas dla podopiecznych."
      />

      {/* Jak wyglądają turnusy — sekcje ze zdjęciami */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <TurnusyOverview />
      </section>

      {/* Terminy i zapisy — dwie karty */}
      {(terminarz || zapisy) && (
        <section className="bg-brand-50/40 dark:bg-slate-900/40 py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <h2 className="mb-10 text-center font-heading text-2xl font-bold text-brand-900 dark:text-slate-100 sm:text-3xl">
              Terminy i zapisy
            </h2>
            <div className="grid gap-6 lg:grid-cols-2">
              {terminarz && (
                <div className="rounded-xl2 border border-brand-100 dark:border-slate-800 bg-white dark:bg-slate-900 p-8 shadow-sm">
                  <div className="mb-5 flex items-center gap-3">
                    <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-brand-50 dark:bg-slate-800 text-brand-600 dark:text-brand-400">
                      <CalendarDays className="size-6" />
                    </span>
                    <h3 className="font-heading text-xl font-bold text-brand-900 dark:text-slate-100">
                      Terminarz
                    </h3>
                  </div>
                  <RichText document={terminarz.body} className="text-base" />
                </div>
              )}

              {zapisy && (
                <div className="flex flex-col rounded-xl2 border border-brand-100 dark:border-slate-800 bg-white dark:bg-slate-900 p-8 shadow-sm">
                  <div className="mb-5 flex items-center gap-3">
                    <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-brand-50 dark:bg-slate-800 text-brand-600 dark:text-brand-400">
                      <ClipboardList className="size-6" />
                    </span>
                    <h3 className="font-heading text-xl font-bold text-brand-900 dark:text-slate-100">
                      Zapisy
                    </h3>
                  </div>
                  <RichText document={zapisy.body} className="text-base" />
                </div>
              )}
            </div>
          </div>
        </section>
      )}

      {/* CTA */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center gap-5 rounded-xl2 bg-gradient-to-br from-brand-700 to-brand-950 p-10 text-center text-white sm:p-14">
          <HeartHandshake className="size-10" />
          <h2 className="font-heading text-2xl font-bold sm:text-3xl">
            Pomóż nam organizować kolejne turnusy
          </h2>
          <p className="max-w-xl text-white/80">
            Dzięki wsparciu darczyńców rodziny naszych podopiecznych mogą złapać
            oddech. Każda wpłata przybliża nas do kolejnego turnusu.
          </p>
          <Button asChild variant="accent" size="lg" className="mt-2">
            <Link href="/#wesprzyj">
              <HeartHandshake className="size-5" />
              Wesprzyj turnusy
            </Link>
          </Button>
        </div>
      </section>
    </>
  );
}
