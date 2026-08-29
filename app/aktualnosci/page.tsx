import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import PageHeader from "@/components/site/PageHeader";
import { getNews, type NewsItem } from "@/lib/contentful";
import { youtubeThumb, formatDatePL } from "@/lib/youtube";

export const revalidate = 60;
export const metadata = { title: "Aktualności — Fundacja Everest" };

function NewsCard({ item }: { item: NewsItem }) {
  const thumb = item.image ?? youtubeThumb(item.videoUrl);
  return (
    <Link
      href={`/aktualnosci/${item.slug}`}
      className="group flex flex-col overflow-hidden rounded-xl2 border border-brand-100 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-sm transition-shadow hover:shadow-lg"
    >
      <div className="relative aspect-[16/10] bg-brand-100 dark:bg-slate-800">
        {thumb && (
          <Image
            src={thumb}
            alt={item.title}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            className="object-cover transition-transform duration-500 group-hover:scale-105"
          />
        )}
      </div>
      <div className="flex flex-1 flex-col p-6">
        <time className="text-sm text-brand-500 dark:text-brand-400">{formatDatePL(item.date)}</time>
        <h2 className="mt-2 font-heading text-xl font-bold text-brand-900 dark:text-slate-100">
          {item.title}
        </h2>
        {item.excerpt && (
          <p className="mt-2 line-clamp-3 flex-1 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
            {item.excerpt}
          </p>
        )}
        <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-brand-700 dark:text-brand-300">
          Czytaj więcej
          <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
        </span>
      </div>
    </Link>
  );
}

export default async function AktualnosciPage() {
  const news = await getNews();

  return (
    <>
      <PageHeader
        title="Aktualności"
        subtitle="Co słychać w Fundacji Everest — wydarzenia, relacje i historie naszych podopiecznych."
      />
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {news.map((item) => (
            <NewsCard key={item.id} item={item} />
          ))}
        </div>
      </section>
    </>
  );
}
