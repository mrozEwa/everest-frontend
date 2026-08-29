import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, HeartHandshake } from "lucide-react";
import RichText from "@/components/RichText";
import SupportForm from "@/components/support/SupportForm";
import { getProteges, getProtegeBySlug } from "@/lib/contentful";

export const revalidate = 60;

export async function generateStaticParams() {
  const proteges = await getProteges();
  return proteges.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const p = await getProtegeBySlug(slug);
  const fullName = p ? `${p.name} ${p.surname}`.trim() : "Podopieczny";
  return { title: `${fullName} — Fundacja Everest` };
}

export default async function ProtegeDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const [p, proteges] = await Promise.all([
    getProtegeBySlug(slug),
    getProteges(),
  ]);
  if (!p) notFound();

  const fullName = `${p.name} ${p.surname}`.trim();
  const protegeOptions = proteges.map((x) => ({
    id: x.id,
    name: `${x.name} ${x.surname}`.trim(),
  }));

  return (
    <article className="pt-28">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <Link
          href="/podopieczni"
          className="inline-flex items-center gap-1 text-sm font-semibold text-brand-700 dark:text-brand-300 hover:text-brand-500"
        >
          <ArrowLeft className="size-4" />
          Wróć do podopiecznych
        </Link>

        <div className="mt-8 grid gap-10 lg:grid-cols-[360px_1fr]">
          {/* Zdjęcie */}
          <div className="lg:sticky lg:top-28 lg:self-start">
            <div className="relative aspect-[3/4] overflow-hidden rounded-xl2 bg-brand-100 dark:bg-slate-800 shadow-lg ring-1 ring-brand-100 dark:ring-slate-800">
              {p.image ? (
                <Image
                  src={p.image}
                  alt={fullName}
                  fill
                  sizes="(max-width: 1024px) 100vw, 360px"
                  className="object-cover"
                  priority
                />
              ) : (
                <div className="grid h-full place-items-center font-heading text-6xl font-bold text-brand-300">
                  {(p.name[0] ?? "") + (p.surname[0] ?? "")}
                </div>
              )}
            </div>
          </div>

          {/* Historia */}
          <div>
            <h1 className="font-heading text-3xl font-bold text-brand-900 dark:text-slate-100 sm:text-4xl">
              {fullName}
            </h1>
            <div className="mt-6">
              {p.description ? (
                <RichText document={p.description} />
              ) : (
                <p className="text-slate-600 dark:text-slate-300">
                  Wkrótce dodamy więcej informacji o tym podopiecznym.
                </p>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Formularz wsparcia — preselekcja tej osoby */}
      <section
        id="wesprzyj"
        className="mt-16 scroll-mt-24 bg-brand-50 dark:bg-slate-800 py-16"
      >
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
          <div>
            <span className="inline-block rounded-full bg-brand-100 dark:bg-slate-800 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-brand-700 dark:text-brand-300">
              Wesprzyj
            </span>
            <h2 className="mt-5 font-heading text-3xl font-bold text-brand-900 dark:text-slate-100">
              Twoja wpłata zmienia życie
            </h2>
            <p className="mt-2 text-xl font-semibold text-brand-600 dark:text-brand-400">
              {fullName}
            </p>
            <p className="mt-4 text-lg leading-relaxed text-slate-600 dark:text-slate-300">
              Wybierz kwotę i formę wsparcia. Wpłata jest przypisana do tej osoby
              — możesz pomóc jednorazowo albo ustawić comiesięczne wsparcie.
            </p>
            <ul className="mt-8 space-y-3 text-slate-700 dark:text-slate-300">
              {[
                "Wpłata trafia dokładnie do tej osoby",
                "Bezpieczna płatność kartą, BLIK, Google Pay",
                "Potwierdzenie i podziękowanie na e-mail",
              ].map((t) => (
                <li key={t} className="flex items-center gap-3">
                  <span className="grid size-6 place-items-center rounded-full bg-accent text-white">
                    <HeartHandshake className="size-3.5" />
                  </span>
                  {t}
                </li>
              ))}
            </ul>
          </div>

          <SupportForm proteges={protegeOptions} defaultProtegeId={p.id} />
        </div>
      </section>
    </article>
  );
}
