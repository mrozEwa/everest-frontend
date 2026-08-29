import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import RichText from "@/components/RichText";
import Gallery from "@/components/site/Gallery";
import { getNews, getNewsBySlug } from "@/lib/contentful";
import { youtubeId, formatDatePL } from "@/lib/youtube";

export const revalidate = 60;

export async function generateStaticParams() {
  const news = await getNews();
  return news.map((n) => ({ slug: n.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const item = await getNewsBySlug(slug);
  return { title: item ? `${item.title} — Fundacja Everest` : "Aktualność" };
}

export default async function NewsDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const item = await getNewsBySlug(slug);
  if (!item) notFound();

  const ytId = youtubeId(item.videoUrl);

  return (
    <article className="pt-28">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <Link
          href="/aktualnosci"
          className="inline-flex items-center gap-1 text-sm font-semibold text-brand-700 dark:text-brand-300 hover:text-brand-500"
        >
          <ArrowLeft className="size-4" />
          Wróć do aktualności
        </Link>

        <time className="mt-8 block text-sm text-brand-500 dark:text-brand-400">
          {formatDatePL(item.date)}
        </time>
        <h1 className="mt-2 font-heading text-3xl font-bold text-brand-900 dark:text-slate-100 sm:text-4xl">
          {item.title}
        </h1>
      </div>

      {/* Media */}
      <div className="mx-auto mt-8 max-w-4xl px-4 sm:px-6 lg:px-8">
        {ytId ? (
          <div className="relative aspect-video overflow-hidden rounded-xl2 shadow-lg">
            <iframe
              className="absolute inset-0 h-full w-full"
              src={`https://www.youtube-nocookie.com/embed/${ytId}`}
              title={item.title}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          </div>
        ) : (
          item.image && (
            <div className="relative aspect-[16/9] overflow-hidden rounded-xl2 shadow-lg">
              <Image
                src={item.image}
                alt={item.title}
                fill
                sizes="(max-width: 1024px) 100vw, 896px"
                className="object-cover"
                priority
              />
            </div>
          )
        )}
      </div>

      {/* Treść */}
      <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
        <RichText document={item.body} />

        {item.gallery.length > 0 && (
          <div className="mt-10">
            <Gallery images={item.gallery} alt={item.title} />
          </div>
        )}
      </div>
    </article>
  );
}
