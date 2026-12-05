import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { Protege } from "@/lib/contentful";

export default function ProtegeCard({ p }: { p: Protege }) {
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
