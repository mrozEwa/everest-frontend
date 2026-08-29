import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import PageHeader from "@/components/site/PageHeader";
import { getProteges, type Protege } from "@/lib/contentful";

export const revalidate = 60;
export const metadata = { title: "Podopieczni — Fundacja Everest" };

function ProtegeCard({ p }: { p: Protege }) {
  const fullName = `${p.name} ${p.surname}`.trim();
  return (
    <Link
      href={`/podopieczni/${p.slug}`}
      className="group flex flex-col overflow-hidden rounded-xl2 border border-brand-100 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-sm transition-shadow hover:shadow-lg"
    >
      <div className="relative aspect-[3/4] bg-brand-100 dark:bg-slate-800">
        {p.image ? (
          <Image
            src={p.image}
            alt={fullName}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
            className="object-cover transition-transform duration-300 group-hover:scale-105"
          />
        ) : (
          <div className="grid h-full place-items-center font-heading text-4xl font-bold text-brand-300">
            {(p.name[0] ?? "") + (p.surname[0] ?? "")}
          </div>
        )}
      </div>
      <div className="flex flex-1 flex-col p-5">
        <h2 className="font-heading text-lg font-bold text-brand-900 dark:text-slate-100">
          {fullName}
        </h2>
        {p.descriptionText && (
          <p className="mt-2 line-clamp-4 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
            {p.descriptionText}
          </p>
        )}
        <span className="mt-3 inline-flex items-center gap-1 text-sm font-semibold text-brand-700 dark:text-brand-300">
          Poznaj historię
          <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
        </span>
      </div>
    </Link>
  );
}

export default async function PodopieczniPage() {
  const proteges = await getProteges();

  return (
    <>
      <PageHeader
        title="Nasi podopieczni"
        subtitle={`Poznaj osoby, którym pomagamy. Obecnie wspieramy ${proteges.length} podopiecznych.`}
      />
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {proteges.map((p) => (
            <ProtegeCard key={p.id} p={p} />
          ))}
        </div>
      </section>
    </>
  );
}
